// BPP Saraban — อ่านหัวหนังสือราชการไทย (ประเภท, จาก, ที่, ลงวันที่, เรื่อง, เรียน/ถึง, ความเร็ว, อ้างถึง, สิ่งที่ส่งมาด้วย)
// รับข้อความทีละบรรทัด (\t = ช่องว่างกว้างระหว่างคอลัมน์ซ้าย/ขวา) จาก pdf.js หรือ OCR
(function (root) {
  "use strict";

  const clean = (s) => String(s || "").replace(/[ \u00a0]+/g, " ").replace(/ *\t+ */g, "\t").trim();
  const flat = (s) => s.replace(/\t+/g, " ");
  const firstSeg = (s) => String(s || "").split(/\t+| {3,}/)[0].trim();

  const MONTHS = [
    "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
    "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม",
    "ม\\.ค\\.", "ก\\.พ\\.", "มี\\.ค\\.", "เม\\.ย\\.", "พ\\.ค\\.", "มิ\\.ย\\.",
    "ก\\.ค\\.", "ส\\.ค\\.", "ก\\.ย\\.", "ต\\.ค\\.", "พ\\.ย\\.", "ธ\\.ค\\."
  ].join("|");
  const DATE_RE = new RegExp("([0-9๐-๙]{1,2})\\s*(" + MONTHS + ")\\s*(?:พ\\.\\s?ศ\\.\\s*)?([0-9๐-๙]{4})");
  const AGENCY_RE = /(สำนักงาน|กระทรวง|กรม|โรงเรียน|องค์การบริหารส่วน|เทศบาล|มหาวิทยาลัย|ศาลากลางจังหวัด|ที่ว่าการอำเภอ|สถานีตำรวจ|โรงพยาบาล|สพป\.|สพม\.|สพฐ\.|ศูนย์|สถาบัน|สภา)/;
  const ADDRESS_START_RE = /^(ถนน|ถ\.|ตำบล|ต\.|หมู่|ม\.|เลขที่|โทร|อำเภอ|อ\.|จังหวัด|จ\.|[0-9๐-๙])/;
  const ADDRESS_CUT_RE = /\s+(?:ถนน|ถ\.|ตำบล|ต\.|หมู่ที่|หมู่|เลขที่|โทร\.?|โทรศัพท์|[0-9๐-๙]{5})/;
  const STOP_RE = /^(เรียน|ถึง|อ้างถึง|สิ่งที่ส่งมาด้วย|ด้วย|ตาม|เนื่องด้วย|เนื่องจาก|อาศัย|โดยที่|ข้าพเจ้า)/;
  const DOTS_RE = /^[.\-_…·•\s]+$/;
  const CODE_MAP = {
    "ศธ": "กระทรวงศึกษาธิการ", "มท": "กระทรวงมหาดไทย", "สธ": "กระทรวงสาธารณสุข", "นม": "จังหวัดนครราชสีมา",
    "กค": "กระทรวงการคลัง", "นร": "สำนักนายกรัฐมนตรี", "ตช": "สำนักงานตำรวจแห่งชาติ", "วธ": "กระทรวงวัฒนธรรม",
    "กษ": "กระทรวงเกษตรและสหกรณ์", "อว": "กระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม"
  };
  const TITLES = [
    [/^บันทึกข้อความ/, "หนังสือภายใน (บันทึกข้อความ)"],
    [/^คำสั่ง/, "คำสั่ง"],
    [/^ประกาศ/, "ประกาศ"],
    [/^ระเบียบ/, "ระเบียบ"],
    [/^ข้อบังคับ/, "ข้อบังคับ"],
    [/^หนังสือรับรอง/, "หนังสือรับรอง"],
    [/^รายงานการประชุม/, "รายงานการประชุม"],
    [/^แถลงการณ์/, "แถลงการณ์"]
  ];

  function parseThaiOfficialDoc(rawText) {
    const raw = String(rawText || "").split(/\r?\n/).map(clean).filter(Boolean);
    const lines = raw.map(flat);
    const all = lines.join("\n");
    const res = {
      docType: "", isCircular: false, urgency: "", secrecy: "", fromAgency: "", docNo: "",
      docDate: "", subject: "", to: "", reference: "", enclosures: "", found: {}
    };

    const subjIdx = lines.findIndex((l) => /^เรื่อง/.test(l));
    const headEnd = subjIdx >= 0 ? subjIdx : Math.min(lines.length, 15);

    // ชั้นความเร็ว / ชั้นความลับ (อยู่บนสุดของหนังสือ)
    lines.slice(0, 8).forEach((l) => {
      if (!res.urgency) {
        const m = l.match(/(ด่วนที่สุด|ด่วนมาก)/);
        if (m) res.urgency = m[1];
        else if (/^ด่วน(\s|$)/.test(l)) res.urgency = "ด่วน";
      }
      if (!res.secrecy && l.length < 20) {
        const m = l.match(/^(ลับที่สุด|ลับมาก|ลับ)(\s|$)/);
        if (m) res.secrecy = m[1];
      }
    });

    // เลขที่หนังสือ "ที่ ..."
    for (let i = 0; i <= headEnd && i < raw.length; i++) {
      const m = raw[i].match(/^ที่\s*[:：.]?\s*(.+)$/);
      if (!m) continue;
      let v = firstSeg(m[1]).split(/\s+วันที่/)[0].trim();
      const ai = v.search(AGENCY_RE);
      if (ai > 0) v = v.slice(0, ai).trim();
      const looksLikeNo = /[0-9๐-๙]/.test(v) && v.length <= 45 &&
        (/\//.test(v) || /^[ก-ฮ]{1,4}\.?\s?[0-9๐-๙]/.test(v) || /^[0-9๐-๙]/.test(v));
      if (looksLikeNo) {
        res.docNo = v.replace(/\s*\/\s*/g, "/");
        break;
      }
    }
    res.isCircular = /\/ว/.test(res.docNo);

    // ประเภทเอกสาร
    let titleIdx = -1;
    for (let i = 0; i < Math.max(headEnd, 1) && i < 12 && i < lines.length; i++) {
      const hit = TITLES.find(([re]) => re.test(lines[i]));
      if (hit) { res.docType = hit[1]; titleIdx = i; break; }
    }
    if (!res.docType) {
      const hasDear = lines.some((l) => /^เรียน/.test(l));
      const hasTo = lines.some((l) => /^ถึง/.test(l));
      if (/ขอแสดงความนับถือ/.test(all) || hasDear) res.docType = "หนังสือภายนอก";
      else if (hasTo) res.docType = "หนังสือประทับตรา";
      else res.docType = "ไม่ทราบประเภท (โปรดตรวจสอบ)";
    }

    // ลงวันที่
    const fmtDate = (d) => `${d[1]} ${d[2]} ${d[3]}`;
    for (let i = 0; i <= headEnd && i < lines.length && !res.docDate; i++) {
      const w = lines[i].match(/วันที่\s*[:.]?\s*(.+)$/);
      const d = w && w[1].match(DATE_RE);
      if (d) res.docDate = fmtDate(d);
    }
    for (let i = 0; i <= headEnd && i < lines.length && !res.docDate; i++) {
      const d = lines[i].match(DATE_RE);
      if (d) res.docDate = fmtDate(d);
    }
    if (!res.docDate) {
      const d = all.match(DATE_RE);
      if (d) res.docDate = fmtDate(d);
    }

    // เรื่อง (รองรับขึ้นบรรทัดใหม่ไม่เกิน 2 บรรทัด)
    if (subjIdx >= 0) {
      let s = lines[subjIdx].replace(/^เรื่อง\s*[:：.]?\s*/, "");
      for (let j = subjIdx + 1; j <= subjIdx + 2 && j < lines.length; j++) {
        const n = lines[j];
        if (STOP_RE.test(n) || DOTS_RE.test(n) || n.length > 70 || DATE_RE.test(n) || /^ที่\s/.test(n)) break;
        s += " " + n;
      }
      res.subject = s.trim();
    }

    // เรียน / ถึง
    const toStart = subjIdx >= 0 ? subjIdx : 0;
    for (let i = toStart; i < Math.min(raw.length, toStart + 6); i++) {
      const m = raw[i].match(/^(เรียน|ถึง)\s*[:：.]?\s*(.+)$/);
      if (m) { res.to = firstSeg(m[2]); break; }
    }

    // อ้างถึง / สิ่งที่ส่งมาด้วย
    const base = Math.max(subjIdx, 0);
    lines.slice(base, base + 10).forEach((l) => {
      let m;
      if (!res.reference && (m = l.match(/^อ้างถึง\s*[:.]?\s*(.+)/))) res.reference = m[1].trim();
      if (!res.enclosures && (m = l.match(/^สิ่งที่ส่งมาด้วย\s*[:.]?\s*(.+)/))) res.enclosures = m[1].trim();
    });

    // จากหน่วยงาน
    const cutAddr = (s) => s.split(ADDRESS_CUT_RE)[0].trim();
    const srIdx = raw.slice(0, headEnd + 1).findIndex((l) => /^ส่วนราชการ/.test(l));
    if (srIdx >= 0) {
      res.fromAgency = firstSeg(raw[srIdx].replace(/^ส่วนราชการ\s*[:：.]?\s*/, "")).split(/\s+โทร/)[0].trim();
    }
    if (!res.fromAgency && titleIdx >= 0 && /คำสั่ง|ประกาศ|ระเบียบ|ข้อบังคับ|แถลงการณ์/.test(res.docType)) {
      let rest = lines[titleIdx].replace(/^(คำสั่ง|ประกาศ|ระเบียบ|ข้อบังคับ|แถลงการณ์)\s*/, "");
      const nx = lines[titleIdx + 1] || "";
      if (!rest && nx && !/^(ที่|เรื่อง)/.test(nx)) rest = nx;
      res.fromAgency = rest.replace(/^ของ/, "").split(/\s*ว่าด้วย/)[0].trim();
    }
    if (!res.fromAgency) {
      const zone = raw.slice(0, Math.max(headEnd, 1));
      outer: for (let i = 0; i < zone.length; i++) {
        const segs = zone[i].split(/\t+/);
        for (let k = 0; k < segs.length; k++) {
          const seg = segs[k];
          const mm = seg.match(AGENCY_RE);
          if (!mm || /^(เรียน|ถึง|เรื่อง)/.test(seg)) continue;
          let name = cutAddr(seg.slice(mm.index));
          const nxt = zone[i + 1] ? flat(zone[i + 1]) : "";
          const isWrap = nxt && k === segs.length - 1 && nxt.length <= 30 && !ADDRESS_START_RE.test(nxt) &&
            !DATE_RE.test(nxt) && !/^(ที่|เรื่อง|เรียน|ถึง)/.test(nxt) && !AGENCY_RE.test(nxt) && !/[0-9๐-๙]{3,}/.test(nxt);
          if (isWrap) name += cutAddr(nxt); // ชื่อหน่วยงานยาวขึ้นบรรทัดใหม่ (ภาษาไทยไม่เว้นวรรค)
          res.fromAgency = name;
          break outer;
        }
      }
    }
    if (!res.fromAgency && res.docNo) {
      const code = (res.docNo.match(/^([ก-ฮ]{2})/) || [])[1];
      if (CODE_MAP[code]) res.fromAgency = `${CODE_MAP[code]} (คาดจากรหัสหนังสือ)`;
    }

    ["docType", "fromAgency", "docNo", "docDate", "subject", "to", "urgency", "reference", "enclosures"].forEach((k) => {
      res.found[k] = Boolean(res[k]) && !/ไม่ทราบประเภท/.test(res[k]);
    });
    return res;
  }

  const api = { parseThaiOfficialDoc };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BPP_SARABAN = api;
})(typeof window !== "undefined" ? window : globalThis);
