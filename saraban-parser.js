// BPP Saraban — สกิลอ่านและวิเคราะห์หัวหนังสือราชการไทยขั้นสูง
// รองรับ: PDF ฟอนต์ไทย PUA (TH Sarabun/Angsana/Cordia), สระอำแยก, ตัวอักษรเว้นวรรค, ข้อความจาก OCR ภาษาไทย
(function (root) {
  "use strict";

  // แปลงรหัส PUA (\uF700-\uF71A) ที่พบประจำในไฟล์ PDF ราชการไทยจาก Word/Windows/Mac ให้เป็น Unicode ไทยมาตรฐาน
  const THAI_PUA_MAP = {
    "\uF700": "\u0E10", // ฐ
    "\uF701": "\u0E34", // ิ
    "\uF702": "\u0E35", // ี
    "\uF703": "\u0E36", // ึ
    "\uF704": "\u0E37", // ื
    "\uF705": "\u0E48", // ่
    "\uF706": "\u0E49", // ้
    "\uF707": "\u0E4A", // ๊
    "\uF708": "\u0E4B", // ๋
    "\uF709": "\u0E4C", // ์
    "\uF70A": "\u0E48", // ่ (ยกสูง)
    "\uF70B": "\u0E49", // ้ (ยกสูง)
    "\uF70C": "\u0E4A", // ๊ (ยกสูง)
    "\uF70D": "\u0E4B", // ๋ (ยกสูง)
    "\uF70E": "\u0E4C", // ์ (ยกสูง)
    "\uF70F": "\u0E0D", // ญ
    "\uF710": "\u0E31", // ั
    "\uF711": "\u0E4D", // ํ
    "\uF712": "\u0E47", // ็
    "\uF713": "\u0E48", // ่ (เลื่อนซ้าย)
    "\uF714": "\u0E49", // ้ (เลื่อนซ้าย)
    "\uF715": "\u0E4A", // ๊ (เลื่อนซ้าย)
    "\uF716": "\u0E4B", // ๋ (เลื่อนซ้าย)
    "\uF717": "\u0E4C", // ์ (เลื่อนซ้าย)
    "\uF718": "\u0E38", // ุ
    "\uF719": "\u0E39", // ู
    "\uF71A": "\u0E3A"  // ฺ
  };

  function normalizeThaiPdfText(input) {
    let s = String(input || "");
    // 1) แปลง PUA ไทยกลับเป็น Unicode มาตรฐาน
    s = s.replace(/[\uF700-\uF71A]/g, (ch) => THAI_PUA_MAP[ch] || ch);
    // 2) ลบอักขระล่องหน (Zero-width / Soft hyphen / BOM)
    s = s.replace(/[\u200B-\u200F\u202A-\u202E\uFEFF\u00AD]/g, "");
    // 3) รวมสระอำที่แยก (ํ + า หรือ า + ํ -> ำ) และจัดลำดับวรรณยุกต์-สระอำ
    s = s.replace(/\u0E4D\u0E32/g, "\u0E33")
         .replace(/\u0E32\u0E4D/g, "\u0E33")
         .replace(/\u0E4D([\u0E48-\u0E4B])\u0E32/g, "$1\u0E33");
    // 4) แก้ช่องว่างหลงระหว่างสระ/วรรณยุกต์กับพยัญชนะไทย (เช่น "เ รื่ อ ง" -> "เรื่อง", "สำ นั ก ง า น")
    s = s.replace(/([\u0E01-\u0E3A\u0E40-\u0E4E])\s+([\u0E31\u0E34-\u0E3A\u0E47-\u0E4E])/g, "$1$2");
    s = s.replace(/([เแโใไ])\s+([\u0E01-\u0E2E])/g, "$1$2");
    // เชื่อมคำหลักของหนังสือราชการที่มักถูกตัดช่องว่างจาก PDF/OCR
    const stitchWords = [
      [/บ\s*ั\s*น\s*ท\s*ึ\s*ก\s*ข\s*้\s*อ\s*ค\s*ว\s*า\s*ม/g, "บันทึกข้อความ"],
      [/ส\s*่\s*ว\s*น\s*ร\s*า\s*ช\s*ก\s*า\s*ร/g, "ส่วนราชการ"],
      [/เ\s*ร\s*ื\s*่?\s*อ\s*ง/g, "เรื่อง"],
      [/เ\s*ร\s*ี\s*ย\s*น/g, "เรียน"],
      [/ว\s*ั\s*น\s*ท\s*ี\s*่?/g, "วันที่"],
      [/ค\s*ำ\s*ส\s*ั\s*่?\s*ง/g, "คำสั่ง"],
      [/ป\s*ร\s*ะ\s*ก\s*า\s*ศ/g, "ประกาศ"],
      [/ส\s*ำ\s*น\s*ั\s*ก\s*ง\s*า\s*น/g, "สำนักงาน"],
      [/โ\s*ร\s*ง\s*เ\s*ร\s*ี\s*ย\s*น/g, "โรงเรียน"],
      [/ด\s*่\s*ว\s*น\s*ท\s*ี\s*่\s*ส\s*ุ\s*ด/g, "ด่วนที่สุด"],
      [/ด\s*่\s*ว\s*น\s*ม\s*า\s*ก/g, "ด่วนมาก"]
    ];
    stitchWords.forEach(([re, rep]) => { s = s.replace(re, rep); });
    return s;
  }

  // ตรวจสอบว่าข้อความที่ pdf.js อ่านได้เป็นภาษาไทยจริงหรือไม่ (กันไฟล์ PDF ฟอนต์เก่าที่อ่านออกมาเป็นตัวอักษรต่างดาว)
  function isTextReadableThai(text) {
    const norm = normalizeThaiPdfText(text);
    const nonSpace = norm.replace(/\s+/g, "");
    if (nonSpace.length < 25) return false;
    const thaiChars = (nonSpace.match(/[\u0E00-\u0E7F]/g) || []).length;
    const ratio = thaiChars / nonSpace.length;
    // ต้องมีตัวอักษรไทยอย่างน้อย 18 ตัว และสัดส่วนภาษาไทย >= 25% (ถ้าต่ำกว่านี้แสดงว่าฟอนต์เพี้ยน/สแกน ควรใช้ OCR)
    return thaiChars >= 18 && ratio >= 0.25;
  }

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
  const AGENCY_RE = /(สำนักงาน|กระทรวง|กรม|โรงเรียน|องค์การบริหารส่วน|เทศบาล|มหาวิทยาลัย|ศาลากลางจังหวัด|ที่ว่าการอำเภอ|สถานีตำรวจ|โรงพยาบาล|สพป\.|สพม\.|สพฐ\.|ศูนย์|สถาบัน|สภา|คณะกรรมการ|กองการศึกษา)/;
  const ADDRESS_START_RE = /^(ถนน|ถ\.|ตำบล|ต\.|หมู่|ม\.|เลขที่|โทร|อำเภอ|อ\.|จังหวัด|จ\.|[0-9๐-๙])/;
  const ADDRESS_CUT_RE = /\s+(?:ถนน|ถ\.|ตำบล|ต\.|หมู่ที่|หมู่|เลขที่|โทร\.?|โทรศัพท์|[0-9๐-๙]{5})/;
  const STOP_RE = /^(เรียน|ถึง|อ้างถึง|สิ่งที่ส่งมาด้วย|ด้วย|ตาม|เนื่องด้วย|เนื่องจาก|อาศัย|โดยที่|ข้าพเจ้า)/;
  const DOTS_RE = /^[.\-_…·•\s]+$/;
  const CODE_MAP = {
    "ศธ": "กระทรวงศึกษาธิการ / สพฐ.", "มท": "กระทรวงมหาดไทย", "สธ": "กระทรวงสาธารณสุข", "นม": "จังหวัดนครราชสีมา",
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

  function extractThaiYear(dateStr) {
    const fixed = String(dateStr || "")
      .replace(/[๐-๙]/g, (d) => String("๐๑๒๓๔๕๖๗๘๙".indexOf(d)))
      .replace(/\b(3\d{3})\b/g, (_, y) => String(Number(y) - 543));
    const m = fixed.match(/\b(25\d{2})\b/);
    return m ? m[1] : "";
  }

  function parseThaiOfficialDoc(rawText) {
    const normalized = normalizeThaiPdfText(rawText);
    const raw = normalized.split(/\r?\n/).map(clean).filter(Boolean);
    const lines = raw.map(flat);
    const all = lines.join("\n");
    const res = {
      docType: "", isCircular: false, urgency: "", secrecy: "", fromAgency: "", docNo: "",
      docDate: "", docYear: "", subject: "", to: "", reference: "", enclosures: "", found: {}
    };

    const subjIdx = lines.findIndex((l) => /^เรื?่?อง\b|^เรื่อง/.test(l));
    const headEnd = subjIdx >= 0 ? subjIdx : Math.min(lines.length, 16);

    // ชั้นความเร็ว / ชั้นความลับ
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

    // เลขที่หนังสือ "ที่ ..." (รองรับ OCR ที่ตกไม้เอกเป็น "ที ")
    for (let i = 0; i <= headEnd && i < raw.length; i++) {
      const m = raw[i].match(/^ที?่?\s*[:：.]?\s*(.+)$/);
      if (!m || !/^ที่|^ที\s/.test(raw[i])) continue;
      let v = firstSeg(m[1]).split(/\s+วันที่/)[0].trim();
      const ai = v.search(AGENCY_RE);
      if (ai > 0) v = v.slice(0, ai).trim();
      const looksLikeNo = /[0-9๐-๙]/.test(v) && v.length <= 48 &&
        (/\//.test(v) || /^[ก-ฮ]{1,4}\.?\s?[0-9๐-๙]/.test(v) || /^[0-9๐-๙]/.test(v));
      if (looksLikeNo) {
        res.docNo = v.replace(/\s*\/\s*/g, "/").replace(/\s+/g, " ").trim();
        break;
      }
    }
    // สำรอง: ค้นหารหัสหนังสือราชการไทยแบบ "ศธ 04065/ว 123" แม้คำว่า "ที่" จะขาดหายจาก OCR
    if (!res.docNo) {
      const headText = lines.slice(0, Math.max(headEnd, 6)).join(" ");
      const fallbackNo = headText.match(/([ก-ฮ]{2}\s*[0-9๐-๙]{4,6}(?:\.[0-9๐-๙]+)?\s*\/\s*(?:ว\s*)?[0-9๐-๙]{1,6})/);
      if (fallbackNo) res.docNo = fallbackNo[1].replace(/\s*\/\s*/g, "/").replace(/\s+/g, " ").trim();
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
    res.docYear = extractThaiYear(res.docDate) || extractThaiYear(res.docNo);

    // เรื่อง (รองรับขึ้นบรรทัดใหม่สูงสุด 3 บรรทัด)
    if (subjIdx >= 0) {
      let s = lines[subjIdx].replace(/^เรื?่?อง\s*[:：.]?\s*/, "");
      for (let j = subjIdx + 1; j <= subjIdx + 3 && j < lines.length; j++) {
        const n = lines[j];
        if (STOP_RE.test(n) || DOTS_RE.test(n) || n.length > 85 || DATE_RE.test(n) || /^ที่\s/.test(n)) break;
        s += " " + n;
      }
      res.subject = s.trim();
    }

    // เรียน / ถึง (รองรับขึ้นบรรทัดใหม่ 1 บรรทัดถ้าชื่อหน่วยงานผู้รับยาว)
    const toStart = subjIdx >= 0 ? subjIdx : 0;
    for (let i = toStart; i < Math.min(raw.length, toStart + 7); i++) {
      const m = raw[i].match(/^(เรียน|ถึง)\s*[:：.]?\s*(.+)$/);
      if (m) {
        let toStr = firstSeg(m[2]);
        const nxt = lines[i + 1] || "";
        if (nxt && nxt.length <= 36 && !STOP_RE.test(nxt) && !DOTS_RE.test(nxt) && !DATE_RE.test(nxt) && /^(เขต|จังหวัด|อำเภอ|ทุกแห่ง|ในสังกัด|โรงเรียน)/.test(nxt)) {
          toStr += " " + nxt;
        }
        res.to = toStr.trim();
        break;
      }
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
          const isWrap = nxt && k === segs.length - 1 && nxt.length <= 36 && !ADDRESS_START_RE.test(nxt) &&
            !DATE_RE.test(nxt) && !/^(ที่|เรื่อง|เรียน|ถึง)/.test(nxt) && !AGENCY_RE.test(nxt) && !/[0-9๐-๙]{3,}/.test(nxt);
          if (isWrap) name += cutAddr(nxt);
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

  // รวมข้อมูลทะเบียนรับ/ส่ง/จองเลขระหว่างเครื่องแบบไม่ทับกัน (ใช้ id + updatedAt + tombstone deletedIds)
  function mergeSarabanDb(localDb, remoteDb) {
    const l = localDb || {};
    const r = remoteDb || {};
    const deletedIds = { ...(r.deletedIds || {}), ...(l.deletedIds || {}) };
    Object.keys(deletedIds).forEach((id) => {
      deletedIds[id] = Math.max(Number((r.deletedIds && r.deletedIds[id]) || 0), Number((l.deletedIds && l.deletedIds[id]) || 0));
    });

    function mergeList(listA, listB) {
      const byId = new Map();
      const apply = (arr) => {
        (Array.isArray(arr) ? arr : []).forEach((item) => {
          if (!item || !item.id) return;
          const delTs = Number(deletedIds[item.id] || 0);
          const itemTs = Number(item.updatedAt || 0);
          if (delTs && delTs >= itemTs) return;
          const prev = byId.get(item.id);
          if (!prev || itemTs >= Number(prev.updatedAt || 0)) {
            byId.set(item.id, item);
          }
        });
      };
      apply(listB);
      apply(listA);
      const out = Array.from(byId.values());
      out.sort((x, y) => Number(y.updatedAt || 0) - Number(x.updatedAt || 0));
      return out;
    }

    const yearsSet = new Set([...(Array.isArray(r.years) ? r.years : []), ...(Array.isArray(l.years) ? l.years : [])]);
    const years = Array.from(yearsSet)
      .map(String)
      .filter((y) => /^25\d{2}$/.test(y))
      .sort((a, b) => Number(b) - Number(a));

    return {
      updatedAt: Math.max(Number(l.updatedAt || 0), Number(r.updatedAt || 0), Date.now()),
      years,
      docYearOverrides: { ...(r.docYearOverrides || {}), ...(l.docYearOverrides || {}) },
      deletedIds,
      received: mergeList(l.received, r.received),
      sent: mergeList(l.sent, r.sent),
      reservations: mergeList(l.reservations, r.reservations)
    };
  }

  const api = { parseThaiOfficialDoc, normalizeThaiPdfText, isTextReadableThai, extractThaiYear, mergeSarabanDb };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BPP_SARABAN = api;
})(typeof window !== "undefined" ? window : globalThis);
