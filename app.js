(() => {
  const STORAGE_FAVS = "bpp_connect_favorites_v2";
  const STORAGE_USER = "bpp_connect_user_v1";
  const STORAGE_THEME = "bpp_connect_theme_v1";
  const STORAGE_ACCENT = "bpp_connect_accent_v1";
  const STORAGE_OVERRIDE = "bpp_connect_systems_override_v10";
  const STORAGE_REMOTE = "bpp_connect_remote_url_v1";
  const STORAGE_NEWS_API = "bpp_connect_news_api_v1";
  const STORAGE_ONESIGNAL = "bpp_connect_onesignal_id_v1";
  const STORAGE_LOCAL_NEWS = "bpp_connect_local_news_v1";
  const STORAGE_USERS = "bpp_connect_users_v3";
  const STORAGE_EVENTS = "bpp_connect_events_v1";
  const STORAGE_SOUND = "bpp_connect_sound_v1";
  const STORAGE_READ_NEWS = "bpp_connect_read_news_v1";

  const STAFF_STATUSES = [
    { id: "school", label: "อยู่โรงเรียน", icon: "🏫", cls: "st-school" },
    { id: "duty", label: "ไปราชการ", icon: "🚗", cls: "st-duty" },
    { id: "leave", label: "ลาป่วย/ลากิจ", icon: "🩺", cls: "st-leave" },
    { id: "remote", label: "ทำงานนอกสถานที่", icon: "💻", cls: "st-remote" }
  ];
  const THAI_DAYS = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];

  const THAI_MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
  const EVENT_COLOR_HEX = { blue: "#007AFF", emerald: "#10B981", amber: "#F59E0B", rose: "#EF4444", purple: "#8B5CF6" };

  const ACCENTS = [
    { id: "blue", label: "ฟ้า Sky Pastel", hex: "#2F80ED" },
    { id: "lavender", label: "ม่วงพาสเทล", hex: "#8B5CF6" },
    { id: "emerald", label: "เขียวมรกต", hex: "#10B981" },
    { id: "gold", label: "ส้มแอปริคอต", hex: "#F59E0B" },
    { id: "rose", label: "ชมพูคอรัล", hex: "#FF5C5C" },
    { id: "sky", label: "ฟ้าคราม", hex: "#0284C7" }
  ];

  const ICONS = {
    wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><circle cx="16.5" cy="13" r="1.2"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clipboardCheck: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    fileCheck: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/>',
    shoppingBag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    barChart: '<path d="M3 3v18h18"/><rect width="4" height="7" x="7" y="10" rx="1"/><rect width="4" height="12" x="15" y="5" rx="1"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    graduationCap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'
  };

  function iconSvg(name, size = 26) {
    const body = ICONS[name] || ICONS.folder;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  }

  function starSvg(filled, size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }

  function chevronSvg() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C7C7CC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
  }

  function canAccessExecutive(role) {
    return role === "director" || role === "admin";
  }

  // เฉพาะ นายธานครินทร์ สุเมธาลังการ (แอดมิน) เท่านั้นที่ปรับปรุงระบบได้
  function isAdminUser(user) {
    return Boolean(user && user.id === "thanakarin" && user.role === "admin");
  }

  // เจ้าของโพสต์ข่าวหรือแอดมินสามารถแก้ไข/ลบข่าวได้
  function canManageNews(user, item) {
    if (!user || !item) return false;
    if (isAdminUser(user)) return true;
    return Boolean(
      (item.authorId && item.authorId === user.id) ||
      (item.author && item.author === user.name)
    );
  }

  function filterSystems(systems, { division, query, role, favoritesOnly, favoritesSet }) {
    const q = (query || "").trim().toLowerCase();
    return systems.filter((s) => {
      if (!canAccessExecutive(role) && s.directorOnly) return false;
      if (favoritesOnly && !favoritesSet.has(s.id)) return false;
      if (division && division !== "all" && s.division !== division) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }

  // Pure-JS UTF-8 FIPS 180-4 SHA-256 for synchronous salted PIN verification without storing plaintext PINs
  function sha256Hex(str) {
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const utf8 = unescape(encodeURIComponent(String(str || "")));
    const bytes = [];
    for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push(i < 4 ? (bitLen >>> (i * 8)) & 0xff : 0);
    const W = new Array(64);
    const ror = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < bytes.length; off += 64) {
      for (let i = 0; i < 16; i++) {
        W[i] = ((bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = ror(W[i - 15], 7) ^ ror(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = ror(W[i - 2], 17) ^ ror(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = ror(e, 6) ^ ror(e, 11) ^ ror(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = ror(a, 2) ^ ror(a, 13) ^ ror(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
      H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
    }
    return H.map((v) => v.toString(16).padStart(8, "0")).join("");
  }

  function hashUserPin(userId, pin) {
    return "sha256:" + sha256Hex("bpp-v4:" + String(userId || "") + ":" + String(pin || ""));
  }

  function authenticateUser(users, userId, pin) {
    const user = (users || []).find((u) => u.id === userId);
    if (!user) return { ok: false, reason: "not_found" };
    if (user.pinHash) {
      if (String(user.pinHash) !== hashUserPin(user.id, pin)) return { ok: false, reason: "invalid_pin" };
      return { ok: true, user };
    }
    if (user.pin && String(user.pin) === String(pin)) return { ok: true, user };
    return { ok: false, reason: "invalid_pin" };
  }

  function getInitial(user) {
    const clean = (user.shortName || user.name || "").replace(/^(ผอ\.|ครู)/, "");
    return clean.charAt(0) || "ค";
  }

  function renderAvatarHtml(user) {
    if (user && user.avatar) {
      return `<div class="user-avatar c-${user.color || "blue"}"><img src="${user.avatar}" alt="" /></div>`;
    }
    return `<div class="user-avatar c-${user?.color || "blue"}">${getInitial(user || {})}</div>`;
  }

  function formatDateYmd(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function formatNewsDate(raw) {
    const s = String(raw || "");
    const parts = s.split(" • ");
    const datePart = (parts[0] || "").replace(/\s*\([^)]*\)/g, "").trim();
    if (!/GMT[+-]\d{4}/.test(datePart)) return s;
    const d = new Date(datePart);
    if (isNaN(d.getTime())) return s;
    const thai = `${d.getDate()} ${THAI_MONTHS[d.getMonth()]} ${d.getFullYear() + 543} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} น.`;
    return parts.length > 1 ? `${thai} • ${parts.slice(1).join(" • ")}` : thai;
  }

  function fixDriveImgUrl(url) {
    const s = String(url || "").trim();
    if (!s) return "";
    // Reject truncated/corrupt base64 data URLs from older posts
    if (s.startsWith("data:image/") && s.length >= 45900) return "";
    const m = s.match(/drive\.google\.com\/thumbnail\?id=([^&]+)/);
    if (m) return `https://lh3.googleusercontent.com/d/${m[1]}=w900`;
    return s;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { filterSystems, authenticateUser, hashUserPin, canAccessExecutive, isAdminUser, canManageNews, formatNewsDate, fixDriveImgUrl };
    return;
  }

  const config = window.SCHOOL_CONFIG;

  function loadSystems() {
    const removedIds = new Set(["project-approval", "procurement", "finance-report"]);
    try {
      const raw = localStorage.getItem(STORAGE_OVERRIDE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // อัปเกรดลิงก์ e-Budget, นิเทศภายใน และอาหารกลางวันมาใช้หน้าในแอป + คุมโทนสีตามฝ่าย + นำ 3 ระบบที่ปิดไว้ชั่วคราวออก + เติมระบบใหม่
          const builtInUrls = { "e-budget": "./ebudget.html", "supervision": "./supervision.html", "school-lunch": "./lunch/index.html" };
          const defaultColorById = Object.fromEntries((config.systems || []).map((x) => [x.id, x.color]));
          const cleaned = parsed
            .filter((s) => !removedIds.has(s.id))
            .map((s) => {
              const upgrade = Boolean(builtInUrls[s.id] && String(s.url || "").includes("script.google.com"));
              const nextUrl = upgrade ? builtInUrls[s.id] : s.url;
              const nextColor = defaultColorById[s.id] || s.color;
              return { ...s, url: nextUrl, color: nextColor, ...(upgrade ? { openExternal: false } : {}) };
            });
          const seen = new Set(cleaned.map((s) => s.id));
          ["executive-brief", "academic-hub", "student-care", "doc-vault", "saraban", "pr-studio"].forEach((newId) => {
            if (!seen.has(newId)) {
              const def = config.systems.find((x) => x.id === newId);
              if (def) cleaned.unshift(def);
            }
          });
          return cleaned;
        }
      }
    } catch (_) {}
    return config.systems.filter((s) => !removedIds.has(s.id));
  }

  const savedFavs = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_FAVS);
      if (raw) return new Set(JSON.parse(raw));
    } catch (_) {}
    return new Set(config.systems.filter((s) => s.pinned).map((s) => s.id));
  })();

  function loadUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_USERS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const defaultById = Object.fromEntries((config.users || []).map((u) => [u.id, u]));
          const seen = new Set(parsed.map((u) => u.id));
          const merged = parsed.map((u) => {
            const def = defaultById[u.id];
            const next = { ...u };
            if (!next.avatar && def && def.avatar) next.avatar = def.avatar;
            if (!next.pinHash && next.pin) next.pinHash = hashUserPin(next.id, next.pin);
            else if (!next.pinHash && def && def.pinHash) next.pinHash = def.pinHash;
            delete next.pin;
            return next;
          });
          (config.users || []).forEach((u) => {
            if (!seen.has(u.id)) merged.push({ ...u });
          });
          return merged;
        }
      }
    } catch (_) {}
    return config.users.map((u) => ({ ...u }));
  }

  function loadEvents() {
    try {
      const raw = localStorage.getItem(STORAGE_EVENTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [...(config.calendarEvents || [])];
  }

  const nowDate = new Date();
  const state = {
    tab: "home",
    division: "all",
    query: "",
    users: loadUsers(),
    events: loadEvents(),
    calYear: nowDate.getFullYear(),
    calMonth: nowDate.getMonth(),
    calSelectedDate: formatDateYmd(nowDate),
    currentUser: null,
    selectedUser: null,
    pinBuffer: "",
    favorites: savedFavs,
    systems: loadSystems(),
    announcements: (() => {
      try {
        const raw = localStorage.getItem(STORAGE_LOCAL_NEWS);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length) return parsed;
        }
      } catch (_) {}
      return [...config.announcements];
    })(),
    obecNews: [],
    obecLoading: false,
    newsSubTab: "school",
    theme: localStorage.getItem(STORAGE_THEME) || "light",
    accent: localStorage.getItem(STORAGE_ACCENT) || "#2F80ED",
    soundEnabled: localStorage.getItem(STORAGE_SOUND) !== "off",
    jiggleMode: false,
    readNewsIds: (() => {
      try {
        const raw = localStorage.getItem(STORAGE_READ_NEWS);
        if (raw) return new Set(JSON.parse(raw));
      } catch (_) {}
      return new Set();
    })(),
    balloonOpen: false,
    pushSubId: "",
    pushDebug: "",
    remoteConfigUrl: config.remoteConfigUrl || localStorage.getItem(STORAGE_REMOTE) || "",
    newsBackendUrl: config.newsBackendUrl || localStorage.getItem(STORAGE_NEWS_API) || "",
    oneSignalAppId: config.oneSignalAppId || localStorage.getItem(STORAGE_ONESIGNAL) || "",
    deferredInstallPrompt: null,
    swReg: null
  };

  const els = {
    metaThemeColor: document.getElementById("metaThemeColor"),
    clock: document.getElementById("iosClock"),
    island: document.getElementById("dynamicIsland"),
    islandText: document.getElementById("islandText"),
    mobilePill: document.getElementById("mobilePill"),
    mobilePillText: document.getElementById("mobilePillText"),
    splash: document.getElementById("splashOverlay"),
    login: document.getElementById("loginOverlay"),
    loginViewList: document.getElementById("loginViewList"),
    loginViewPin: document.getElementById("loginViewPin"),
    userList: document.getElementById("userList"),
    pinBackBtn: document.getElementById("pinBackBtn"),
    pinUserHead: document.getElementById("pinUserHead"),
    pinDots: document.getElementById("pinDots"),
    pinHint: document.getElementById("pinHint"),
    iosKeypad: document.getElementById("iosKeypad"),
    unlock: document.getElementById("unlockOverlay"),
    unlockName: document.getElementById("unlockName"),
    unlockPosition: document.getElementById("unlockPosition"),
    appContainer: document.getElementById("appContainer"),
    appScroll: document.getElementById("appScroll"),
    homeHeroSection: document.getElementById("homeHeroSection"),
    searchBarWrap: document.getElementById("searchBarWrap"),
    iosTabBar: document.getElementById("iosTabBar"),
    mascotDockBtn: document.getElementById("mascotDockBtn"),
    schoolLogo: document.getElementById("schoolLogo"),
    schoolName: document.getElementById("schoolName"),
    schoolSubtitle: document.getElementById("schoolSubtitle"),
    userChipBtn: document.getElementById("userChipBtn"),
    userChipLabel: document.getElementById("userChipLabel"),
    bellBtn: document.getElementById("bellBtn"),
    bellBadge: document.getElementById("bellBadge"),
    notifBalloon: document.getElementById("notifBalloon"),
    balloonList: document.getElementById("balloonList"),
    markAllReadBtn: document.getElementById("markAllReadBtn"),
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    main: document.getElementById("mainContent"),
    tabItems: document.querySelectorAll(".tab-item"),
    sheetBackdrop: document.getElementById("sheetBackdrop"),
    sheetBody: document.getElementById("sheetBody"),
    inAppOverlay: document.getElementById("inAppOverlay"),
    inAppTitle: document.getElementById("inAppTitle"),
    inAppFrame: document.getElementById("inAppFrame"),
    inAppLoading: document.getElementById("inAppLoading"),
    inAppBackBtn: document.getElementById("inAppBackBtn"),
    inAppReloadBtn: document.getElementById("inAppReloadBtn"),
    inAppExternalBtn: document.getElementById("inAppExternalBtn")
  };

  function applyTheme() {
    const isDark = state.theme === "dark";
    const bgHex = isDark ? "#0B1220" : "#EAF5FF";
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.style.setProperty("--ios-blue", state.accent);
    document.documentElement.style.backgroundColor = bgHex;
    if (document.body) document.body.style.backgroundColor = bgHex;
    if (els.metaThemeColor) {
      els.metaThemeColor.content = isDark ? "#0D1628" : "#D4EAFF";
    }
    try {
      localStorage.setItem(STORAGE_THEME, state.theme);
      localStorage.setItem(STORAGE_ACCENT, state.accent);
    } catch (_) {}
  }
  applyTheme();

  let audioCtx = null;
  function playSound(kind = "tap") {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (kind === "unlock" || kind === "success") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.3, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (kind === "error") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.16);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(kind === "pin" ? 680 : 520, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch (_) {}
  }

  function haptic() {
    if (navigator.vibrate) navigator.vibrate(8);
  }

  function updateClock() {
    if (!els.clock) return;
    const now = new Date();
    els.clock.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  }
  updateClock();
  setInterval(updateClock, 15000);

  let islandTimer = null;
  function notifyIsland(msg) {
    haptic();
    if (els.island && els.islandText) {
      els.islandText.textContent = msg;
      els.island.classList.add("expanded");
    }
    if (els.mobilePill && els.mobilePillText) {
      els.mobilePillText.textContent = msg;
      els.mobilePill.classList.add("show");
    }
    clearTimeout(islandTimer);
    islandTimer = setTimeout(() => {
      if (els.island) els.island.classList.remove("expanded");
      if (els.mobilePill) els.mobilePill.classList.remove("show");
    }, 2400);
  }

  // Prevent pinch-zoom only (touch-action: manipulation handles double-tap cleanly without blocking fast taps)
  document.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: false });

  // --- Cloud / OTA Sync ---
  async function syncRemoteConfig(silent = true) {
    const url = (state.remoteConfigUrl || "").trim();
    if (!url) return false;
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("fetch_failed");
      const data = await res.json();
      if (Array.isArray(data.systems) && data.systems.length > 0) {
        state.systems = data.systems;
        localStorage.setItem(STORAGE_OVERRIDE, JSON.stringify(data.systems));
      }
      if (Array.isArray(data.announcements)) {
        state.announcements = data.announcements;
      }
      render();
      if (!silent) notifyIsland("ซิงก์ข้อมูลล่าสุดสำเร็จ");
      return true;
    } catch (_) {
      if (!silent) notifyIsland("ไม่สามารถดึงข้อมูลจากลิงก์คลาวด์ได้");
      return false;
    }
  }

  async function checkForAppUpdate() {
    notifyIsland("กำลังตรวจหาอัปเดต...");
    await syncRemoteConfig(true);
    try {
      if (state.swReg) {
        await state.swReg.update();
        if (state.swReg.waiting) {
          state.swReg.waiting.postMessage("SKIP_WAITING");
        }
      }
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      notifyIsland("อัปเดตเป็นเวอร์ชันล่าสุดแล้ว");
      setTimeout(() => window.location.reload(), 700);
    } catch (_) {
      window.location.reload();
    }
  }

  // --- Splash & Auth Flow ---
  function renderUserList() {
    els.userList.innerHTML = state.users
      .map(
        (u, i) => `
        <button type="button" class="user-row" style="animation-delay:${i * 40}ms" data-user="${u.id}">
          ${renderAvatarHtml(u)}
          <div class="user-meta">
            <strong>${u.name}</strong>
            <span>${u.position}</span>
          </div>
          ${chevronSvg()}
        </button>`
      )
      .join("");
  }

  function openPinPad(user) {
    haptic();
    state.selectedUser = user;
    state.pinBuffer = "";
    els.pinUserHead.innerHTML = `
      ${renderAvatarHtml(user)}
      <h3>${user.name}</h3>
      <p>${user.position}</p>
    `;
    els.pinHint.textContent = "กรอกรหัส PIN 4 หลัก";
    updatePinDots();
    els.loginViewList.classList.add("hidden");
    els.loginViewPin.classList.remove("hidden");
  }

  function backToUserList() {
    haptic();
    state.selectedUser = null;
    state.pinBuffer = "";
    els.loginViewPin.classList.add("hidden");
    els.loginViewList.classList.remove("hidden");
  }

  function updatePinDots(isError = false) {
    const spans = els.pinDots.querySelectorAll("span");
    spans.forEach((sp, idx) => sp.classList.toggle("filled", idx < state.pinBuffer.length));
    els.pinDots.classList.toggle("error", isError);
  }

  function submitPin() {
    if (!state.selectedUser) return;
    const res = authenticateUser(state.users, state.selectedUser.id, state.pinBuffer);
    if (!res.ok) {
      playSound("error");
      updatePinDots(true);
      els.pinHint.textContent = "รหัส PIN ไม่ถูกต้อง (หากลืมรหัสติดต่อแอดมิน)";
      notifyIsland("รหัสผ่านไม่ถูกต้อง");
      setTimeout(() => {
        state.pinBuffer = "";
        updatePinDots(false);
      }, 420);
      return;
    }

    playSound("unlock");
    state.currentUser = res.user;
    try { localStorage.setItem(STORAGE_USER, res.user.id); } catch (_) {}
    syncOneSignalUser(res.user.id);
    notifyAndroidBridgeUser(res.user.id);
    setTimeout(() => syncStaffGpsPresence(false), 600);
    startRealtimeStaffGps();

    els.unlockName.textContent = res.user.name;
    els.unlockPosition.textContent = res.user.position;
    els.login.classList.add("hidden");
    els.unlock.classList.remove("hidden");
    notifyIsland(`ยินดีต้อนรับ ${res.user.shortName}`);
    render();

    setTimeout(() => {
      els.unlock.classList.add("hidden");
      els.appContainer.classList.remove("hidden");
      els.iosTabBar.classList.remove("hidden");
      els.appContainer.classList.remove("app-reveal");
      void els.appContainer.offsetWidth;
      els.appContainer.classList.add("app-reveal");
    }, 1050);
  }

  function showLoginScreen() {
    renderUserList();
    state.selectedUser = null;
    state.pinBuffer = "";
    els.loginViewPin.classList.add("hidden");
    els.loginViewList.classList.remove("hidden");
    els.appContainer.classList.add("hidden");
    els.iosTabBar.classList.add("hidden");
    els.login.classList.remove("hidden");
  }

  function playSplashThenLogin() {
    els.appContainer.classList.add("hidden");
    els.iosTabBar.classList.add("hidden");
    els.login.classList.add("hidden");
    els.splash.classList.remove("hidden", "exit");

    setTimeout(() => {
      els.splash.classList.add("exit");
      showLoginScreen();
      setTimeout(() => els.splash.classList.add("hidden"), 520);
    }, 1750);
  }

  els.userList.addEventListener("click", (e) => {
    const row = e.target.closest("[data-user]");
    if (!row) return;
    const user = state.users.find((u) => u.id === row.dataset.user);
    if (user) openPinPad(user);
  });

  els.pinBackBtn.addEventListener("click", backToUserList);

  // Instant 0ms keypad response on pointerdown (no 300ms iOS click lag or missed taps)
  els.iosKeypad.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest("[data-key]");
    if (!btn) return;
    e.preventDefault();
    haptic();
    playSound("pin");
    const key = btn.dataset.key;
    if (key === "clear") {
      state.pinBuffer = "";
      updatePinDots(false);
      return;
    }
    if (key === "del") {
      state.pinBuffer = state.pinBuffer.slice(0, -1);
      updatePinDots(false);
      return;
    }
    if (state.pinBuffer.length >= 4) return;
    state.pinBuffer += key;
    updatePinDots(false);
    if (state.pinBuffer.length === 4) {
      setTimeout(submitPin, 110);
    }
  });

  // --- Admin System Editor Sheet (Only for ครูธานครินทร์) ---
  function openAdminSystemSheet(existingSys = null) {
    if (!isAdminUser(state.currentUser)) return;
    const s = existingSys || {
      id: "sys-" + Date.now(),
      name: "",
      shortName: "",
      description: "",
      division: "academic",
      url: "https://script.google.com/macros/s/",
      icon: "folder",
      color: "blue",
      pinned: false,
      directorOnly: false
    };

    els.sheetBody.innerHTML = `
      <h3 style="margin:0 0 10px">${existingSys ? "แก้ไขระบบงาน" : "เพิ่มระบบงาน GAS ใหม่"}</h3>
      <input class="admin-input" id="admName" placeholder="ชื่อระบบเต็ม (เช่น ระบบพัสดุ)" value="${s.name}" />
      <input class="admin-input" id="admShort" placeholder="ชื่อย่อใต้ไอคอน (เช่น พัสดุ)" value="${s.shortName}" />
      <input class="admin-input" id="admDesc" placeholder="คำอธิบายสั้นๆ" value="${s.description}" />
      <input class="admin-input" id="admUrl" placeholder="ลิงก์ GAS (https://script.google.com/...)" value="${s.url}" />
      <select class="admin-select" id="admDiv">
        <option value="academic" ${s.division === "academic" ? "selected" : ""}>ฝ่ายวิชาการ</option>
        <option value="budget" ${s.division === "budget" ? "selected" : ""}>ฝ่ายงบประมาณ</option>
        <option value="personnel" ${s.division === "personnel" ? "selected" : ""}>ฝ่ายบุคคล</option>
        <option value="general" ${s.division === "general" ? "selected" : ""}>ฝ่ายทั่วไป</option>
      </select>
      <select class="admin-select" id="admColor">
        ${["blue", "emerald", "amber", "purple", "rose", "indigo", "teal", "sky", "slate"]
          .map((c) => `<option value="${c}" ${s.color === c ? "selected" : ""}>สีไอคอน: ${c}</option>`)
          .join("")}
      </select>
      <label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px">
        <input type="checkbox" id="admDirector" ${s.directorOnly ? "checked" : ""} /> แสดงเฉพาะผู้บริหาร / แอดมิน
      </label>
      <button class="btn-primary" id="admSaveBtn">บันทึกการเปลี่ยนแปลง</button>
      <button class="btn-secondary" id="admCancelBtn">ยกเลิก</button>
    `;
    els.sheetBackdrop.classList.add("open");

    document.getElementById("admCancelBtn").onclick = closeSheet;
    document.getElementById("admSaveBtn").onclick = () => {
      const name = document.getElementById("admName").value.trim();
      const url = document.getElementById("admUrl").value.trim();
      if (!name) { notifyIsland("กรุณากรอกชื่อระบบ"); return; }
      const updated = {
        ...s,
        name,
        shortName: document.getElementById("admShort").value.trim() || name.slice(0, 12),
        description: document.getElementById("admDesc").value.trim() || "ระบบงาน Google Apps Script",
        url,
        division: document.getElementById("admDiv").value,
        color: document.getElementById("admColor").value,
        directorOnly: document.getElementById("admDirector").checked
      };
      if (existingSys) {
        state.systems = state.systems.map((item) => (item.id === s.id ? updated : item));
      } else {
        state.systems = [updated, ...state.systems];
      }
      localStorage.setItem(STORAGE_OVERRIDE, JSON.stringify(state.systems));
      closeSheet();
      notifyIsland("บันทึกระบบงานแล้ว");
      render();
    };
  }

  function exportConfigForGithub() {
    const updatedConfig = {
      ...config,
      newsBackendUrl: state.newsBackendUrl,
      oneSignalAppId: state.oneSignalAppId,
      remoteConfigUrl: state.remoteConfigUrl,
      users: state.users,
      calendarEvents: state.events,
      systems: state.systems,
      announcements: state.announcements
    };
    const code = `window.SCHOOL_CONFIG = ${JSON.stringify(updatedConfig, null, 2)};\n`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(
        () => notifyIsland("คัดลอก apps-config.js แล้ว นำไปวางบน GitHub ได้เลย"),
        () => notifyIsland("คัดลอกไม่สำเร็จ")
      );
    }
  }

  function postToBackend(payload) {
    const apiUrl = (state.newsBackendUrl || "").trim();
    if (!apiUrl) return;
    fetch(apiUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload)
    }).catch(() => {});
  }

  const STORAGE_STAFF_GPS = "bpp_staff_gps_v1";
  const STORAGE_GEOFENCE = "bpp_connect_geofence_v1";

  function haversineMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const rad = (d) => (d * Math.PI) / 180;
    const dLat = rad(lat2 - lat1);
    const dLng = rad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function loadStaffGpsMap() {
    try {
      const raw = localStorage.getItem(STORAGE_STAFF_GPS);
      if (raw) return JSON.parse(raw) || {};
    } catch (_) {}
    return {};
  }

  function getStaffPresenceInfo(userId) {
    const map = state.staffGps || {};
    const rec = map[userId];
    if (!rec || !rec.updatedAt) {
      return { status: "not_installed", label: "ยังไม่ได้ติดตั้งแอป", cls: "st-gray", dotColor: "#94A3B8", distText: "ยังไม่เคยเปิดใช้งานบนมือถือ", timeStr: "" };
    }
    const dist = typeof rec.dist === "number" ? rec.dist : null;
    const distText = dist === null ? "" : dist >= 1000 ? `ห่าง ร.ร. ${(dist / 1000).toFixed(2)} กม.` : `ห่าง ร.ร. ${dist} ม.`;
    if (rec.status === "at_school") {
      return { status: "at_school", label: "อยู่โรงเรียน", cls: "st-green", dotColor: "#10B981", distText: distText || "อยู่ในเขตโรงเรียน", timeStr: rec.timeStr || "" };
    }
    return { status: "away", label: "ไม่อยู่โรงเรียน", cls: "st-red", dotColor: "#EF4444", distText: distText || "อยู่นอกเขตโรงเรียน", timeStr: rec.timeStr || "" };
  }

  async function syncStaffGpsPresence(manualTrigger = false) {
    const apiUrl = (state.newsBackendUrl || (config && config.newsBackendUrl) || "").trim();
    // 1) ดึงพิกัดโรงเรียน + แผนที่สถานะ GPS ของบุคลากรทุกคนจากคลาวด์
    let geo = null;
    try { geo = JSON.parse(localStorage.getItem(STORAGE_GEOFENCE) || "null"); } catch (_) {}
    if (apiUrl) {
      try {
        const [gpsRes, lvRes] = await Promise.all([
          fetch(`${apiUrl}?action=get_kv&key=${encodeURIComponent(STORAGE_STAFF_GPS)}`, { cache: "no-store" }).then((r) => r.json()).catch(() => null),
          fetch(`${apiUrl}?action=leaves`, { cache: "no-store" }).then((r) => r.json()).catch(() => null)
        ]);
        if (gpsRes && gpsRes.ok && gpsRes.value && typeof gpsRes.value === "object") {
          state.staffGps = { ...(state.staffGps || {}), ...gpsRes.value };
          try { localStorage.setItem(STORAGE_STAFF_GPS, JSON.stringify(state.staffGps)); } catch (_) {}
        }
        if (lvRes && lvRes.ok && lvRes.geofence && lvRes.geofence.lat) {
          geo = lvRes.geofence;
          try { localStorage.setItem(STORAGE_GEOFENCE, JSON.stringify(geo)); } catch (_) {}
        }
      } catch (_) {}
    }
    if (state.tab === "home") render();

    // 2) จับพิกัด GPS ของผู้ใช้ (ไม่เด้งถามซ้ำทุกรอบ! ถามแค่ครั้งแรกหรือตอนกดปุ่มอัปเดตเอง)
    const u = state.currentUser;
    if (!u || !navigator.geolocation) {
      if (manualTrigger) notifyIsland("อุปกรณ์นี้ไม่รองรับการจับพิกัด GPS");
      return;
    }

    const STORAGE_GPS_OPT = "bpp_gps_opt_in_v1";
    const myPrev = (state.staffGps || {})[u.id];
    const lastUpdated = (myPrev && myPrev.updatedAt) || 0;
    const isFresh = (Date.now() - lastUpdated) < 60 * 60 * 1000; // ยังไม่เกิน 60 นาที

    if (!manualTrigger) {
      const savedOpt = localStorage.getItem(STORAGE_GPS_OPT);
      if (savedOpt === "denied") return; // เคยปฏิเสธแล้ว ไม่รบกวนซ้ำ
      if (savedOpt === "asked" && isFresh) return; // เคยขอแล้วและข้อมูลยังใหม่ ไม่เด้งถามซ้ำ
      // ตรวจสิทธิ์ผ่าน Permissions API (ถ้าเครื่องรองรับและยังไม่เคย granted + เคยขอไปแล้ว ให้รอผู้ใช้กดเอง)
      let permState = "unknown";
      try {
        if (navigator.permissions && navigator.permissions.query) {
          const perm = await navigator.permissions.query({ name: "geolocation" });
          permState = perm.state;
        }
      } catch (_) {}
      if (permState === "denied") {
        localStorage.setItem(STORAGE_GPS_OPT, "denied");
        return;
      }
      if (permState !== "granted" && (savedOpt === "asked" || savedOpt === "granted")) {
        return; // บน iPhone Safari ไม่เด้งขอซ้ำทุกครั้งที่เปิดแอป (กดอัปเดตเองได้เมื่อแตะรูปโปรไฟล์)
      }
    }

    try { localStorage.setItem(STORAGE_GPS_OPT, "asked"); } catch (_) {}
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        try { localStorage.setItem(STORAGE_GPS_OPT, "granted"); } catch (_) {}
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const hasSchoolPin = geo && geo.lat !== "" && geo.lng !== "" && !Number.isNaN(Number(geo.lat));
        const radius = Number((geo && geo.radiusMeters) || 150);
        const dist = hasSchoolPin ? haversineMeters(Number(geo.lat), Number(geo.lng), lat, lng) : 0;
        const atSchool = !hasSchoolPin || dist <= radius;
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} น.`;
        const nextMap = {
          ...(state.staffGps || {}),
          [u.id]: {
            status: atSchool ? "at_school" : "away",
            dist: hasSchoolPin ? dist : null,
            lat: Number(lat.toFixed(5)),
            lng: Number(lng.toFixed(5)),
            updatedAt: Date.now(),
            timeStr
          }
        };
        state.staffGps = nextMap;
        try { localStorage.setItem(STORAGE_STAFF_GPS, JSON.stringify(nextMap)); } catch (_) {}
        if (apiUrl) {
          fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify({ action: "save_kv", key: STORAGE_STAFF_GPS, value: nextMap })
          }).catch(() => {});
        }
        if (manualTrigger) notifyIsland(atSchool ? `🟢 อยู่โรงเรียน (${dist} ม.)` : `🔴 ไม่อยู่โรงเรียน (ห่าง ${dist} ม.)`);
        if (state.tab === "home") render();
      },
      (err) => {
        if (err && err.code === 1) {
          try { localStorage.setItem(STORAGE_GPS_OPT, "denied"); } catch (_) {}
        }
        if (manualTrigger) notifyIsland("กรุณาอนุญาตการเข้าถึงตำแหน่ง GPS เพื่ออัปเดตสถานะ");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  function getThaiGreeting(user) {
    const fullName = (user && user.name) || "";
    const isFemale = /^(นางสาว|นาง|ด\.ญ\.|เด็กหญิง)/.test(fullName);
    return isFemale || !fullName ? "สวัสดีค่ะ" : "สวัสดีครับ";
  }

  // --- Sky Pastel TorraOS-Inspired Hero Banner (Rendered outside #mainContent so search stays focused) ---
  function renderSkyHero() {
    if (!els.homeHeroSection) return;
    const showHero = state.tab === "home" && !state.query.trim();
    els.homeHeroSection.classList.toggle("hidden", !showHero);
    if (!showHero) return;

    const u = state.currentUser;
    const now = new Date();
    const hr = now.getHours();
    const isFem = /^(นางสาว|นาง|ด\.ญ\.|เด็กหญิง)/.test((u && u.name) || "") || !(u && u.name);
    const suffix = isFem ? "ค่ะ" : "ครับ";
    let greetWord = hr < 12 ? `อรุณสวัสดิ์${suffix}` : hr < 17 ? `สวัสดี${suffix}` : `สวัสดีตอนเย็น${suffix}`;
    let subGreeting = hr < 12
      ? "เช้านี้พร้อมลุยงานโรงเรียนไปด้วยกันนะ"
      : hr < 17
        ? "วันนี้มีอะไรให้ BPP Connect ช่วยดูแลบ้าง?"
        : "สรุปงานวันนี้เรียบร้อยแล้วพักผ่อนด้วยนะ";
    let bubbleHtml = hr < 12
      ? 'เช้านี้พร้อมลุยงาน<br>โรงเรียนแล้วนะ <span class="bubble-heart">♡</span>'
      : hr < 17
        ? 'ดูแลงานโรงเรียนครบ<br>จบในที่เดียว <span class="bubble-heart">♡</span>'
        : 'งานครบพร้อมเสมอ<br>พักผ่อนด้วยนะ <span class="bubble-heart">♡</span>';
    const shortName = u ? u.shortName : "";
    const thaiDate = `วัน${THAI_DAYS[now.getDay()]}ที่ ${now.getDate()} ${THAI_MONTHS[now.getMonth()]} ${now.getFullYear() + 543}`;
    const todayStr = formatDateYmd(now);
    const todayCount = state.events.filter((ev) => ev.date === todayStr).length;
    const unreadCount = getUnreadAnnouncements().length;
    const latestUrgent = state.announcements.find((a) => a.urgent) || state.announcements[0];
    const todayHoliday = THAI_HOLIDAYS[todayStr] || "";

    const rawUrgentTitle = latestUrgent ? String(latestUrgent.title || "").trim() : "";
    const hasLeadingSym = /^[\u2600-\u27BF\uD83C-\uDBFF\uDC00-\uDFFF]/.test(rawUrgentTitle);
    const pillTop = todayHoliday
      ? `🏛️ วันหยุดราชการ • ${todayHoliday}`
      : rawUrgentTitle
        ? (hasLeadingSym ? rawUrgentTitle : `✨ ${rawUrgentTitle}`)
        : `📅 ${thaiDate}`;
    const pillSub = unreadCount > 0
      ? `ประกาศใหม่ ${unreadCount} เรื่อง • กิจกรรมวันนี้ ${todayCount}`
      : `กิจกรรมวันนี้ ${todayCount} รายการ • แตะดูประกาศ`;

    els.homeHeroSection.innerHTML = `
      <div class="sky-hero-inner">
        <div class="sky-hero-copy">
          <div class="sky-greeting-row">
            <h2 class="sky-greeting-title">${greetWord}${shortName ? ` <span>${shortName}</span>` : ""}</h2>
            <svg class="sky-heart-ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </div>
          <p class="sky-greeting-sub">${subGreeting}</p>
          <button type="button" class="sky-status-pill" id="heroStatusPill">
            <span class="sky-pill-main">${pillTop}</span>
            <span class="sky-pill-sub">${pillSub}</span>
          </button>
        </div>
        <div class="sky-hero-mascot-wrap" id="heroMascotWrap">
          <div class="sky-speech-bubble">${bubbleHtml}</div>
          <img class="sky-mascot-hero" src="./icons/mascot-hero.png?v=431" alt="มาสคอตคุณครูโรงเรียนบ้านป่าไผ่" onerror="this.closest('.sky-hero-mascot-wrap').classList.add('mascot-missing')" />
        </div>
      </div>`;
  }

  // --- Live Staff Status Strip (GPS Green / Red / Gray) ---
  function renderGreetingAndStaff() {
    const u = state.currentUser;
    let countGreen = 0, countRed = 0, countGray = 0;
    const staffHtml = state.users
      .map((usr) => {
        const gps = getStaffPresenceInfo(usr.id);
        if (gps.status === "at_school") countGreen++;
        else if (gps.status === "away") countRed++;
        else countGray++;
        const isMe = u && usr.id === u.id;
        return `
          <button type="button" class="staff-pill" data-staff-id="${usr.id}">
            <div class="staff-avatar-ring ${gps.cls}">
              ${renderAvatarHtml(usr)}
              <span class="staff-gps-dot" style="background:${gps.dotColor}" title="${gps.label}"></span>
            </div>
            <span class="staff-name">${isMe ? "ฉัน" : usr.shortName}</span>
          </button>`;
      })
      .join("");

    return `
      <div class="section-header">
        <h2 class="section-title sky-section-title">สถานะบุคลากร (GPS)</h2>
        <span class="section-sub">🟢${countGreen} 🔴${countRed} ⚪${countGray}</span>
      </div>
      <div class="sky-staff-card">
        <div class="staff-strip">${staffHtml}</div>
      </div>`;
  }

  function openStaffSheet(userId) {
    const target = state.users.find((x) => x.id === userId);
    if (!target) return;
    haptic();
    playSound("tap");
    const isMe = state.currentUser && state.currentUser.id === target.id;
    const gps = getStaffPresenceInfo(target.id);
    const badgeEmoji = gps.status === "at_school" ? "🟢" : gps.status === "away" ? "🔴" : "⚪";

    els.sheetBody.innerHTML = `
      <div class="sheet-head">
        ${renderAvatarHtml(target)}
        <div>
          <h3>${target.name}</h3>
          <p>${target.position}</p>
        </div>
      </div>
      <div class="sheet-note">
        <div><strong>สถานะ GPS ปัจจุบัน:</strong> ${badgeEmoji} ${gps.label}</div>
        ${gps.distText ? `<div><strong>ระยะห่าง:</strong> ${gps.distText}</div>` : ""}
        ${gps.timeStr ? `<div><strong>อัปเดตล่าสุด:</strong> ${gps.timeStr}</div>` : ""}
        <div><strong>เบอร์ติดต่อ:</strong> ${target.phone || "ยังไม่ได้เพิ่มเบอร์ในโปรไฟล์"}</div>
      </div>
      ${isMe ? `<button type="button" class="btn-primary" id="refreshMyGpsBtn">📍 อัปเดตพิกัด GPS ของฉันตอนนี้</button>` : ""}
      ${isMe ? `<button type="button" class="btn-secondary" id="openIosGpsGuideBtn">📱 คู่มือตั้งค่า GPS อัตโนมัติสำหรับ iPhone (PDF)</button>` : ""}
      ${!isMe && target.phone ? `<a href="tel:${target.phone.replace(/[^0-9+]/g, "")}" class="btn-primary" style="display:block;text-align:center;text-decoration:none">📞 โทรออก (${target.phone})</a>` : ""}
      <button type="button" class="btn-secondary" id="staffCloseBtn">ปิด</button>
    `;
    els.sheetBackdrop.classList.add("open");
    document.getElementById("staffCloseBtn").onclick = closeSheet;
    const gpsBtn = document.getElementById("refreshMyGpsBtn");
    if (gpsBtn) {
      gpsBtn.onclick = () => {
        closeSheet();
        notifyIsland("กำลังตรวจสอบพิกัด GPS...");
        syncStaffGpsPresence(true);
      };
    }
    const iosBtn = document.getElementById("openIosGpsGuideBtn");
    if (iosBtn) {
      iosBtn.onclick = () => {
        closeSheet();
        openIosGpsGuidePdf();
      };
    }
  }

  let _gpsPollTimer = null;
  let _gpsWatchId = null;
  let _lastWatchPush = 0;

  function notifyAndroidBridgeUser(userId) {
    try {
      if (window.BppAndroidBridge) {
        if (userId && typeof window.BppAndroidBridge.setUserId === "function") {
          window.BppAndroidBridge.setUserId(String(userId));
        } else if (!userId && typeof window.BppAndroidBridge.stopTracking === "function") {
          window.BppAndroidBridge.stopTracking();
        }
      }
    } catch (_) {}
  }

  function startRealtimeStaffGps() {
    if (state.currentUser) notifyAndroidBridgeUser(state.currentUser.id);
    if (!_gpsPollTimer) {
      _gpsPollTimer = setInterval(() => {
        if (document.visibilityState !== "visible") return;
        const apiUrl = (state.newsBackendUrl || (config && config.newsBackendUrl) || "").trim();
        if (!apiUrl) return;
        fetch(`${apiUrl}?action=get_kv&key=${encodeURIComponent(STORAGE_STAFF_GPS)}`, { cache: "no-store" })
          .then((r) => r.json())
          .then((gpsRes) => {
            if (gpsRes && gpsRes.ok && gpsRes.value && typeof gpsRes.value === "object") {
              const prev = JSON.stringify(state.staffGps || {});
              const next = JSON.stringify(gpsRes.value);
              if (prev !== next) {
                state.staffGps = gpsRes.value;
                try { localStorage.setItem(STORAGE_STAFF_GPS, next); } catch (_) {}
                if (state.tab === "home") render();
              }
            }
          })
          .catch(() => {});
      }, 15000);
    }
  }

  function openIosGpsGuidePdf() {
    const apiUrl = (state.newsBackendUrl || (config && config.newsBackendUrl) || "").trim();
    const u = state.currentUser || { id: "napaporn", name: "บุคลากรโรงเรียนบ้านป่าไผ่" };
    const arriveUrl = `${apiUrl}?action=staff_gps_ping&userId=${encodeURIComponent(u.id)}&status=at_school`;
    const leaveUrl = `${apiUrl}?action=staff_gps_ping&userId=${encodeURIComponent(u.id)}&status=away`;

    const copyBtnHtml = (id, label) => `<button type="button" class="btn-secondary" id="${id}" style="margin:6px 0">${label}</button>`;
    els.sheetBody.innerHTML = `
      <h3 style="margin:0 0 6px">📱 ตั้งค่า GPS อัตโนมัติสำหรับ iPhone</h3>
      <div class="sheet-note" style="font-size:12.5px;line-height:1.6">
        <strong>สำหรับ:</strong> ${u.name}<br>
        ใช้แอป <strong>คำสั่งลัด (Shortcuts)</strong> ที่มีติดเครื่อง iPhone อยู่แล้ว ตั้งครั้งเดียว ระบบจะเปลี่ยนสี 🟢/🔴 ให้อัตโนมัติแม้ล็อกหน้าจอไว้!
      </div>
      <div style="font-size:12.5px;font-weight:700;margin:8px 0 4px">ขั้นตอนที่ 1: เมื่อมาถึงโรงเรียน (ขึ้นสีเขียว 🟢)</div>
      <div class="sheet-note" style="font-size:12px;line-height:1.55">
        1. เปิดแอป <strong>คำสั่งลัด (Shortcuts)</strong> → แท็บ <strong>การทำงานอัตโนมัติ (Automation)</strong> → กด <strong>+</strong><br>
        2. เลือก <strong>เมื่อมาถึง (Arrive)</strong> → เลือกตำแหน่ง <strong>โรงเรียนบ้านป่าไผ่</strong> → เลือก <strong>ทำงานทันที (Run Immediately)</strong> → กด ถัดไป<br>
        3. กด <strong>สร้างการทำงานอัตโนมัติว่างเปล่า</strong> → ค้นหาคำสั่ง <strong>รับเนื้อหาของ URL (Get Contents of URL)</strong><br>
        4. วางลิงก์ "มาถึงโรงเรียน" ด้านล่างลงไป → กด <strong>เสร็จสิ้น</strong>
      </div>
      ${copyBtnHtml("copyIosArriveBtn", "📋 คัดลอกลิงก์ 🟢 มาถึงโรงเรียน")}
      <div style="font-size:12.5px;font-weight:700;margin:8px 0 4px">ขั้นตอนที่ 2: เมื่อออกจากโรงเรียน (ขึ้นสีแดง 🔴)</div>
      <div class="sheet-note" style="font-size:12px;line-height:1.55">
        ทำเหมือนขั้นตอนที่ 1 แต่เลือก <strong>เมื่อออกจาก (Leave)</strong> ตำแหน่ง <strong>โรงเรียนบ้านป่าไผ่</strong> แล้ววางลิงก์ "ออกจากโรงเรียน" ด้านล่างครับ
      </div>
      ${copyBtnHtml("copyIosLeaveBtn", "📋 คัดลอกลิงก์ 🔴 ออกจากโรงเรียน")}
      <button type="button" class="btn-primary" id="downloadIosPdfBtn" style="margin-top:8px">🖨️ เปิดคู่มือฉบับพิมพ์ PDF (A4)</button>
      <button type="button" class="btn-secondary" id="closeIosGuideBtn">ปิด</button>
    `;
    els.sheetBackdrop.classList.add("open");
    document.getElementById("closeIosGuideBtn").onclick = closeSheet;
    document.getElementById("copyIosArriveBtn").onclick = () => {
      navigator.clipboard.writeText(arriveUrl).then(() => notifyIsland("คัดลอกลิงก์ 🟢 มาถึงโรงเรียนแล้ว")).catch(() => notifyIsland(arriveUrl));
    };
    document.getElementById("copyIosLeaveBtn").onclick = () => {
      navigator.clipboard.writeText(leaveUrl).then(() => notifyIsland("คัดลอกลิงก์ 🔴 ออกจากโรงเรียนแล้ว")).catch(() => notifyIsland(leaveUrl));
    };
    document.getElementById("downloadIosPdfBtn").onclick = () => {
      closeSheet();
      window.open("./ios-gps-guide.html", "_blank", "noopener");
    };
  }

  // วันหยุดราชการ / นักขัตฤกษ์ไทย (พ.ศ. 2569–2570 / 2026–2027)
  const THAI_HOLIDAYS = {
    "2026-01-01": "วันขึ้นปีใหม่",
    "2026-01-02": "วันหยุดราชการเพิ่มพิเศษ (ปีใหม่)",
    "2026-03-03": "วันมาฆบูชา",
    "2026-04-06": "วันจักรี",
    "2026-04-13": "วันสงกรานต์",
    "2026-04-14": "วันสงกรานต์",
    "2026-04-15": "วันสงกรานต์",
    "2026-05-04": "วันฉัตรมงคล",
    "2026-05-11": "วันพืชมงคล",
    "2026-05-31": "วันวิสาขบูชา",
    "2026-06-01": "ชดเชยวันวิสาขบูชา",
    "2026-06-03": "วันเฉลิมพระชนมพรรษาพระราชินี",
    "2026-07-28": "วันเฉลิมพระชนมพรรษา ร.10",
    "2026-07-29": "วันอาสาฬหบูชา",
    "2026-07-30": "วันเข้าพรรษา",
    "2026-08-12": "วันแม่แห่งชาติ",
    "2026-10-13": "วันนวมินทรมหาราช",
    "2026-10-23": "วันปิยมหาราช",
    "2026-12-05": "วันพ่อแห่งชาติ",
    "2026-12-07": "ชดเชยวันพ่อแห่งชาติ",
    "2026-12-10": "วันรัฐธรรมนูญ",
    "2026-12-31": "วันสิ้นปี",
    "2027-01-01": "วันขึ้นปีใหม่",
    "2027-02-21": "วันมาฆบูชา",
    "2027-02-22": "ชดเชยวันมาฆบูชา",
    "2027-04-06": "วันจักรี",
    "2027-04-13": "วันสงกรานต์",
    "2027-04-14": "วันสงกรานต์",
    "2027-04-15": "วันสงกรานต์",
    "2027-05-04": "วันฉัตรมงคล",
    "2027-05-20": "วันวิสาขบูชา",
    "2027-06-03": "วันเฉลิมพระชนมพรรษาพระราชินี",
    "2027-07-18": "วันอาสาฬหบูชา",
    "2027-07-19": "วันเข้าพรรษา",
    "2027-07-20": "ชดเชยวันอาสาฬหบูชา",
    "2027-07-28": "วันเฉลิมพระชนมพรรษา ร.10",
    "2027-08-12": "วันแม่แห่งชาติ",
    "2027-10-13": "วันนวมินทรมหาราช",
    "2027-10-23": "วันปิยมหาราช",
    "2027-10-25": "ชดเชยวันปิยมหาราช",
    "2027-12-05": "วันพ่อแห่งชาติ",
    "2027-12-06": "ชดเชยวันพ่อแห่งชาติ",
    "2027-12-10": "วันรัฐธรรมนูญ",
    "2027-12-31": "วันสิ้นปี"
  };

  // --- Academic Calendar (Google Calendar Style on Home Screen) ---
  function renderCalendarWidget() {
    const year = state.calYear;
    const month = state.calMonth;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayStr = formatDateYmd(new Date());
    const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}`;

    let cells = "";
    for (let i = 0; i < firstDay; i++) cells += `<div class="cal-day empty"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const ymd = `${monthPrefix}-${String(d).padStart(2, "0")}`;
      const dow = (firstDay + d - 1) % 7;
      const isWeekend = dow === 0 || dow === 6;
      const holidayName = THAI_HOLIDAYS[ymd] || "";
      const dayEvents = state.events.filter((ev) => ev.date === ymd);
      const cls = [
        "cal-day",
        isWeekend ? "weekend" : "",
        holidayName ? "holiday" : "",
        ymd === todayStr ? "today" : "",
        ymd === state.calSelectedDate ? "selected" : ""
      ].filter(Boolean).join(" ");
      const dots = [
        ...(holidayName ? [`<span class="cal-dot" style="background:#EF4444"></span>`] : []),
        ...dayEvents.slice(0, 3).map((ev) => `<span class="cal-dot" style="background:${EVENT_COLOR_HEX[ev.color] || "#007AFF"}"></span>`)
      ].slice(0, 3).join("");
      cells += `<button type="button" class="${cls}" data-cal-day="${ymd}" title="${holidayName}"><span>${d}</span><span class="cal-dots">${dots}</span></button>`;
    }

    const selectedHoliday = THAI_HOLIDAYS[state.calSelectedDate] || "";
    const monthHolidays = Object.entries(THAI_HOLIDAYS)
      .filter(([k]) => k.startsWith(monthPrefix))
      .sort(([a], [b]) => a.localeCompare(b));
    const selectedEvents = state.events.filter((ev) => ev.date === state.calSelectedDate);
    const displayEvents = selectedEvents.length
      ? selectedEvents
      : state.events.filter((ev) => ev.date && ev.date.startsWith(monthPrefix)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
    const agendaLabel = selectedHoliday
      ? `วันหยุด: ${selectedHoliday}`
      : selectedEvents.length
        ? `กิจกรรมวันที่ ${state.calSelectedDate.split("-").reverse().join("/")}`
        : `กิจกรรมในเดือน ${THAI_MONTHS[month]} ${year + 543}`;

    const holidayBadgesHtml = selectedHoliday
      ? `<div class="cal-holiday-pill">🏛️ วันหยุดราชการ (${state.calSelectedDate.split("-").reverse().join("/")}) • ${selectedHoliday}</div>`
      : monthHolidays
          .map(([dt, name]) => `<div class="cal-holiday-pill">🏛️ ${dt.split("-").reverse().join("/")} • ${name}</div>`)
          .join("");

    // โหมดกระชับหน้าหลัก: แสดงการ์ดกิจกรรมวันนี้/สัปดาห์นี้ 1-2 บรรทัด กดขยายดูทั้งเดือนได้ทันที
    if (!state.calExpanded) {
      const todayHoliday = THAI_HOLIDAYS[todayStr] || "";
      const upcoming = state.events
        .filter((ev) => ev.date && ev.date >= todayStr)
        .sort((a, b) => a.date.localeCompare(b.date));
      const nextEv = upcoming[0] || state.events[0] || null;
      const summaryLine = todayHoliday
        ? `🏛️ วันนี้เป็นวันหยุดราชการ: ${todayHoliday}`
        : nextEv
          ? `${nextEv.date === todayStr ? "วันนี้" : nextEv.date.split("-").reverse().join("/")}${nextEv.time ? ` • ${nextEv.time} น.` : ""} — ${nextEv.title}`
          : "ยังไม่มีกิจกรรมที่กำลังจะมาถึง";

      return `
        <div class="cal-compact-card">
          <div class="cal-compact-left" id="calExpandBtn" role="button" tabindex="0">
            <div class="cal-compact-ico">📅</div>
            <div class="cal-compact-text">
              <strong>ปฏิทินวิชาการ • ${THAI_MONTHS[month]} ${year + 543}</strong>
              <span>${summaryLine}</span>
            </div>
          </div>
          <div class="cal-compact-actions">
            <button type="button" class="admin-mini-btn" id="calExpandBtn2">ดูทั้งเดือน ▾</button>
          </div>
        </div>`;
    }

    return `
      <div class="section-header">
        <h2 class="section-title">ปฏิทินวิชาการ</h2>
        <button type="button" class="admin-mini-btn" id="calCollapseBtn">ย่อเก็บ ▴</button>
      </div>
      <div class="cal-widget">
        <div class="cal-top">
          <div class="cal-month-nav">
            <button type="button" class="cal-nav-btn" id="calPrevBtn" aria-label="เดือนก่อน">&lsaquo;</button>
            <div class="cal-month-label">${THAI_MONTHS[month]} ${year + 543}</div>
            <button type="button" class="cal-nav-btn" id="calNextBtn" aria-label="เดือนถัดไป">&rsaquo;</button>
          </div>
          <button type="button" class="cal-add-btn" id="calAddBtn">+ เพิ่มกิจกรรม</button>
        </div>
        <div class="cal-weekdays"><span>อา</span><span>จ</span><span>อ</span><span>พ</span><span>พฤ</span><span>ศ</span><span>ส</span></div>
        <div class="cal-days">${cells}</div>
        <div class="cal-agenda">
          ${holidayBadgesHtml}
          ${
            displayEvents.length === 0 && !holidayBadgesHtml
              ? '<div style="text-align:center;font-size:12px;color:var(--ios-secondary);padding:6px 0">ยังไม่มีกิจกรรมในเดือนนี้ — กด "+ เพิ่มกิจกรรม" ได้เลย</div>'
              : displayEvents
                  .map(
                    (ev) => `
                    <button type="button" class="cal-event-pill" data-cal-evt="${ev.id}">
                      <span class="cal-event-bar" style="background:${EVENT_COLOR_HEX[ev.color] || "#007AFF"}"></span>
                      <div class="cal-event-info">
                        <strong>${ev.title}</strong>
                        <span>${ev.date.split("-").reverse().join("/")}${ev.time ? ` • ${ev.time} น.` : ""}${ev.location ? ` • ${ev.location}` : ""}</span>
                      </div>
                      ${chevronSvg()}
                    </button>`
                  )
                  .join("")
          }
        </div>
      </div>`;
  }

  function openCalendarEventDetail(id) {
    const ev = state.events.find((e) => e.id === id);
    if (!ev) return;
    haptic();
    const canEdit = canManageNews(state.currentUser, ev);
    els.sheetBody.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
        <span style="width:12px;height:12px;border-radius:50%;background:${EVENT_COLOR_HEX[ev.color] || "#007AFF"};flex-shrink:0"></span>
        <h3 style="margin:0;font-size:17px">${ev.title}</h3>
      </div>
      <div class="sheet-note">
        <div><strong>วันที่:</strong> ${ev.date.split("-").reverse().join("/")}${ev.time ? ` เวลา ${ev.time} น.` : ""}</div>
        ${ev.location ? `<div><strong>สถานที่:</strong> ${ev.location}</div>` : ""}
        ${ev.notes ? `<div style="margin-top:6px">${ev.notes}</div>` : ""}
        ${ev.author ? `<div style="margin-top:6px;opacity:0.8">เพิ่มโดย: ${ev.author}</div>` : ""}
      </div>
      ${canEdit ? '<button class="btn-primary" id="calDetailEditBtn">แก้ไขกิจกรรม</button><button class="btn-danger" id="calDetailDelBtn">ลบกิจกรรม</button>' : ""}
      <button class="btn-secondary" id="calDetailCloseBtn">ปิด</button>
    `;
    els.sheetBackdrop.classList.add("open");
    document.getElementById("calDetailCloseBtn").onclick = closeSheet;
    if (canEdit) {
      document.getElementById("calDetailEditBtn").onclick = () => openCalendarEventSheet(ev);
      document.getElementById("calDetailDelBtn").onclick = () => {
        state.events = state.events.filter((x) => x.id !== ev.id);
        try { localStorage.setItem(STORAGE_EVENTS, JSON.stringify(state.events)); } catch (_) {}
        postToBackend({ action: "delete_event", id: ev.id });
        closeSheet();
        notifyIsland("ลบกิจกรรมแล้ว");
        render();
      };
    }
  }

  function openCalendarEventSheet(existing = null) {
    haptic();
    const u = state.currentUser;
    const esc = (v) => String(v || "").replace(/"/g, "&quot;");
    const defaultDate = existing ? existing.date : state.calSelectedDate;
    els.sheetBody.innerHTML = `
      <h3 style="margin:0 0 8px">${existing ? "แก้ไขกิจกรรมปฏิทิน" : "เพิ่มกิจกรรมปฏิทินวิชาการ"}</h3>
      <input class="admin-input" id="evTitle" placeholder="ชื่อกิจกรรม (เช่น ประชุมวิชาการ / สอบปลายภาค)" value="${esc(existing?.title)}" />
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <input class="admin-input" id="evDate" type="date" value="${esc(defaultDate)}" />
        <input class="admin-input" id="evTime" type="time" value="${esc(existing?.time || "09:00")}" />
      </div>
      <input class="admin-input" id="evLocation" placeholder="สถานที่ (ถ้ามี)" value="${esc(existing?.location)}" />
      <textarea class="admin-input" id="evNotes" rows="2" placeholder="รายละเอียดเพิ่มเติม...">${existing?.notes || ""}</textarea>
      <select class="admin-select" id="evColor">
        <option value="blue" ${(existing?.color || "blue") === "blue" ? "selected" : ""}>สีฟ้า (ทั่วไป/ประชุม)</option>
        <option value="emerald" ${existing?.color === "emerald" ? "selected" : ""}>สีเขียว (วิชาการ)</option>
        <option value="amber" ${existing?.color === "amber" ? "selected" : ""}>สีส้ม (งบประมาณ/กิจกรรม)</option>
        <option value="rose" ${existing?.color === "rose" ? "selected" : ""}>สีแดง (สำคัญ/กำหนดส่ง)</option>
        <option value="purple" ${existing?.color === "purple" ? "selected" : ""}>สีม่วง (อบรม/นิเทศ)</option>
      </select>
      <button class="btn-primary" id="evSaveBtn">บันทึกกิจกรรม</button>
      <button class="btn-secondary" id="evCancelBtn">ยกเลิก</button>
    `;
    els.sheetBackdrop.classList.add("open");
    document.getElementById("evCancelBtn").onclick = closeSheet;
    document.getElementById("evSaveBtn").onclick = () => {
      const title = document.getElementById("evTitle").value.trim();
      const date = document.getElementById("evDate").value;
      if (!title || !date) { notifyIsland("กรุณากรอกชื่อกิจกรรมและวันที่"); return; }
      const saved = {
        id: existing ? existing.id : "evt-" + Date.now(),
        title,
        date,
        time: document.getElementById("evTime").value,
        location: document.getElementById("evLocation").value.trim(),
        notes: document.getElementById("evNotes").value.trim(),
        color: document.getElementById("evColor").value,
        authorId: existing ? existing.authorId : (u ? u.id : ""),
        author: existing ? existing.author : (u ? u.name : "")
      };
      if (existing) {
        state.events = state.events.map((x) => (x.id === existing.id ? saved : x));
      } else {
        state.events = [...state.events, saved];
      }
      state.calSelectedDate = date;
      const parts = date.split("-");
      state.calYear = Number(parts[0]);
      state.calMonth = Number(parts[1]) - 1;
      try { localStorage.setItem(STORAGE_EVENTS, JSON.stringify(state.events)); } catch (_) {}
      postToBackend({ action: "save_event", event: saved });
      closeSheet();
      notifyIsland(existing ? "อัปเดตกิจกรรมแล้ว" : "เพิ่มกิจกรรมลงปฏิทินแล้ว");
      render();
    };
  }

  // --- Self Profile / Photo / PIN Editor + Admin User Manager ---
  function openSelfProfileSheet() {
    const u = state.currentUser;
    if (!u) return;
    haptic();
    let avatarData = u.avatar || "";
    const esc = (v) => String(v || "").replace(/"/g, "&quot;");
    els.sheetBody.innerHTML = `
      <h3 style="margin:0 0 8px">แก้ไขโปรไฟล์และรหัสผ่าน</h3>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
        <div id="selfAvatarWrap">${renderAvatarHtml({ ...u, avatar: avatarData })}</div>
        <div>
          <label class="admin-mini-btn" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer">
            <span>📷 เปลี่ยนรูปโปรไฟล์</span>
            <input type="file" id="selfAvatarFile" accept="image/*" style="display:none" />
          </label>
          <button type="button" class="admin-mini-btn del ${avatarData ? "" : "hidden"}" id="selfClearAvatar" style="margin-left:4px">ลบรูป</button>
        </div>
      </div>
      <input class="admin-input" id="selfName" placeholder="ชื่อ-นามสกุล" value="${esc(u.name)}" />
      <input class="admin-input" id="selfShort" placeholder="ชื่อเรียกสั้นๆ (เช่น ครูน้ำเพชร)" value="${esc(u.shortName)}" />
      <input class="admin-input" id="selfPhone" type="tel" placeholder="เบอร์โทรศัพท์ (สำหรับโทรด่วนในแอป)" value="${esc(u.phone)}" />
      <input class="admin-input" id="selfPin" type="tel" maxlength="4" placeholder="รหัส PIN 4 หลักใหม่ (เว้นว่างหากไม่เปลี่ยน)" />
      <button class="btn-primary" id="selfSaveBtn">บันทึกข้อมูลส่วนตัว</button>
      <button class="btn-secondary" id="selfCancelBtn">ยกเลิก</button>
    `;
    els.sheetBackdrop.classList.add("open");

    const fileIn = document.getElementById("selfAvatarFile");
    const clearBtn = document.getElementById("selfClearAvatar");
    const wrap = document.getElementById("selfAvatarWrap");
    fileIn.onchange = async () => {
      const f = fileIn.files && fileIn.files[0];
      if (!f) return;
      try {
        avatarData = await compressImageFile(f);
        wrap.innerHTML = renderAvatarHtml({ ...u, avatar: avatarData });
        clearBtn.classList.remove("hidden");
      } catch (_) { notifyIsland("ไม่สามารถอ่านรูปภาพได้"); }
    };
    clearBtn.onclick = () => {
      avatarData = "";
      wrap.innerHTML = renderAvatarHtml({ ...u, avatar: "" });
      clearBtn.classList.add("hidden");
    };

    document.getElementById("selfCancelBtn").onclick = closeSheet;
    document.getElementById("selfSaveBtn").onclick = () => {
      const name = document.getElementById("selfName").value.trim();
      const shortName = document.getElementById("selfShort").value.trim();
      const phone = document.getElementById("selfPhone").value.trim();
      const newPin = document.getElementById("selfPin").value.trim();
      if (!name) { notifyIsland("กรุณากรอกชื่อ-นามสกุล"); return; }
      if (newPin && !/^\d{4}$/.test(newPin)) { notifyIsland("รหัส PIN ต้องเป็นตัวเลข 4 หลัก"); return; }

      const updated = {
        ...u,
        name,
        shortName: shortName || u.shortName,
        phone,
        pinHash: newPin ? hashUserPin(u.id, newPin) : (u.pinHash || hashUserPin(u.id, u.pin || "1234")),
        avatar: avatarData
      };
      delete updated.pin;
      state.users = state.users.map((x) => (x.id === u.id ? updated : x));
      state.currentUser = updated;
      try { localStorage.setItem(STORAGE_USERS, JSON.stringify(state.users)); } catch (_) {}
      postToBackend({ action: "save_user", user: updated });
      closeSheet();
      notifyIsland("บันทึกโปรไฟล์เรียบร้อยแล้ว");
      render();
    };
  }

  function openAdminUserSheet(existing = null) {
    if (!isAdminUser(state.currentUser)) return;
    haptic();
    const esc = (v) => String(v || "").replace(/"/g, "&quot;");
    els.sheetBody.innerHTML = `
      <h3 style="margin:0 0 8px">${existing ? "แก้ไขผู้ใช้ / รีเซ็ตรหัสผ่าน" : "เพิ่มผู้ใช้งานใหม่"}</h3>
      <input class="admin-input" id="admUsrName" placeholder="ชื่อ-นามสกุล" value="${esc(existing?.name)}" />
      <input class="admin-input" id="admUsrShort" placeholder="ชื่อย่อ (เช่น ครูสมชาย)" value="${esc(existing?.shortName)}" />
      <input class="admin-input" id="admUsrPos" placeholder="ตำแหน่ง (เช่น ครู / เจ้าหน้าที่)" value="${esc(existing?.position)}" />
      <select class="admin-select" id="admUsrRole">
        <option value="teacher" ${(existing?.role || "teacher") === "teacher" ? "selected" : ""}>บทบาท: ครู</option>
        <option value="head" ${existing?.role === "head" ? "selected" : ""}>บทบาท: หัวหน้ากลุ่มงาน</option>
        <option value="director" ${existing?.role === "director" ? "selected" : ""}>บทบาท: ผู้อำนวยการ</option>
        <option value="admin" ${existing?.role === "admin" ? "selected" : ""}>บทบาท: แอดมิน</option>
      </select>
      <input class="admin-input" id="admUsrPin" type="tel" maxlength="4" placeholder="${existing ? "เว้นว่างหากไม่เปลี่ยน (คงเดิม)" : "ตั้งรหัส PIN 4 หลัก"}" value="${existing ? "" : "1234"}" />
      <button class="btn-primary" id="admUsrSaveBtn">บันทึกผู้ใช้งาน</button>
      <button class="btn-secondary" id="admUsrCancelBtn">ยกเลิก</button>
    `;
    els.sheetBackdrop.classList.add("open");
    document.getElementById("admUsrCancelBtn").onclick = closeSheet;
    document.getElementById("admUsrSaveBtn").onclick = () => {
      const name = document.getElementById("admUsrName").value.trim();
      const pin = document.getElementById("admUsrPin").value.trim();
      if (!name) { notifyIsland("กรุณากรอกชื่อ-นามสกุล"); return; }
      if ((!existing && !/^\d{4}$/.test(pin)) || (existing && pin && !/^\d{4}$/.test(pin))) {
        notifyIsland("รหัส PIN ต้องเป็นตัวเลข 4 หลัก"); return;
      }
      const id = existing ? existing.id : "usr-" + Date.now();
      const saved = {
        id,
        name,
        shortName: document.getElementById("admUsrShort").value.trim() || name.split(" ")[0],
        position: document.getElementById("admUsrPos").value.trim() || "ครู",
        role: document.getElementById("admUsrRole").value,
        pinHash: pin ? hashUserPin(id, pin) : (existing.pinHash || hashUserPin(id, existing.pin || "1234")),
        color: existing ? existing.color : ["blue", "emerald", "amber", "teal", "purple", "sky"][state.users.length % 6],
        avatar: existing ? (existing.avatar || "") : ""
      };
      if (existing) {
        state.users = state.users.map((x) => (x.id === existing.id ? saved : x));
        if (state.currentUser && state.currentUser.id === saved.id) state.currentUser = saved;
      } else {
        state.users = [...state.users, saved];
      }
      try { localStorage.setItem(STORAGE_USERS, JSON.stringify(state.users)); } catch (_) {}
      postToBackend({ action: "save_user", user: saved });
      closeSheet();
      notifyIsland(existing ? "อัปเดตข้อมูล/รหัสผ่านแล้ว" : "เพิ่มผู้ใช้งานใหม่แล้ว");
      render();
    };
  }

  // --- Real Push Notifications (Unified OneSignalSDKWorker.js — no SW conflict!) ---
  async function cleanupLegacySw() {
    if (!("serviceWorker" in navigator)) return;
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (const r of regs) {
        const url = (r.active && r.active.scriptURL) || (r.installing && r.installing.scriptURL) || "";
        if (url.endsWith("/sw.js")) {
          await r.unregister();
        }
      }
    } catch (_) {}
  }

  function syncOneSignalUser(userId) {
    if (!window.OneSignalDeferred) return;
    window.OneSignalDeferred.push(async function (OneSignal) {
      try {
        if (userId) await OneSignal.login(String(userId));
        else await OneSignal.logout();
      } catch (_) {}
    });
  }

  function initOneSignal() {
    const appId = (state.oneSignalAppId || "").trim();
    if (!appId) return;
    const isGhPages = location.pathname.startsWith("/banpaphai-school-hub");
    cleanupLegacySw().then(() => {
      window.OneSignalDeferred = window.OneSignalDeferred || [];
      window.OneSignalDeferred.push(async function (OneSignal) {
        try {
          await OneSignal.init({
            appId,
            allowLocalhostAsSecureOrigin: true,
            serviceWorkerPath: isGhPages ? "banpaphai-school-hub/OneSignalSDKWorker.js" : "OneSignalSDKWorker.js",
            serviceWorkerUpdaterPath: isGhPages ? "banpaphai-school-hub/OneSignalSDKWorker.js" : "OneSignalSDKWorker.js",
            serviceWorkerParam: { scope: isGhPages ? "/banpaphai-school-hub/" : "/" }
          });
          const sub = OneSignal.User && OneSignal.User.PushSubscription;
          if (state.currentUser && state.currentUser.id) {
            try { await OneSignal.login(String(state.currentUser.id)); } catch (_) {}
          }
          state.pushDebug = `SDK พร้อม (perm=${Notification?.permission || "?"}, optedIn=${Boolean(sub?.optedIn)})`;
          if (sub && sub.id && sub.optedIn) {
            state.pushSubId = sub.id;
          }
          if (state.tab === "settings") render();
          if (sub && sub.addEventListener) {
            sub.addEventListener("change", (ev) => {
              state.pushSubId = ev.current && ev.current.optedIn ? (ev.current.id || "active") : "";
              state.pushDebug = `sub=${state.pushSubId || "none"}`;
              if (state.tab === "settings") render();
            });
          }
        } catch (err) {
          state.pushDebug = "Init err: " + (err && err.message ? err.message : String(err));
          if (state.tab === "settings") render();
        }
      });
    });
  }

  async function enablePushNotifications() {
    haptic();
    if (!("Notification" in window)) {
      notifyIsland("บน iPhone ต้องเปิดจากไอคอนหน้าจอโฮม (iOS 16.4+)");
      return;
    }

    const appId = (state.oneSignalAppId || "").trim();
    if (appId && window.OneSignalDeferred) {
      notifyIsland("กำลังลงทะเบียนแจ้งเตือน...");
      window.OneSignalDeferred.push(async function (OneSignal) {
        try {
          await OneSignal.Notifications.requestPermission();
          if (state.currentUser && state.currentUser.id) {
            try { await OneSignal.login(String(state.currentUser.id)); } catch (_) {}
          }
          const sub = OneSignal.User && OneSignal.User.PushSubscription;
          if (sub) {
            await sub.optIn();
            state.pushSubId = sub.id || (sub.optedIn ? "subscribed" : "");
            state.pushDebug = `id=${sub.id || "pending"}, optedIn=${Boolean(sub.optedIn)}`;
          }
          playSound("success");
          notifyIsland(state.pushSubId ? "ลงทะเบียน Push สำเร็จแล้ว!" : "อนุญาตแล้ว รอซิงก์สักครู่");
          render();
        } catch (err) {
          state.pushDebug = "OptIn err: " + (err && err.message ? err.message : String(err));
          notifyIsland("ลงทะเบียนไม่สำเร็จ ดูข้อความในหน้าตั้งค่า");
          render();
        }
      });
      return;
    }

    try {
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        notifyIsland("อนุญาตแจ้งเตือนบนเครื่องนี้แล้ว");
        if (state.swReg && state.swReg.showNotification) {
          state.swReg.showNotification("BPP Connect", {
            body: "เปิดรับการแจ้งเตือนข่าวสารโรงเรียนบ้านป่าไผ่เรียบร้อยแล้ว",
            icon: "./icons/school-logo.png"
          });
        } else {
          new Notification("BPP Connect", {
            body: "เปิดรับการแจ้งเตือนข่าวสารโรงเรียนบ้านป่าไผ่เรียบร้อยแล้ว",
            icon: "./icons/school-logo.png"
          });
        }
      } else {
        notifyIsland("ยังไม่ได้อนุญาตการแจ้งเตือน");
      }
      render();
    } catch (_) {
      notifyIsland("บน iPhone ต้องเพิ่มลงหน้าจอโฮมก่อนเปิดแจ้งเตือน");
    }
  }

  // --- Live OBEC News + School Broadcast News ---
  async function loadLiveNews(force = false) {
    if (state.obecLoading && !force) return;
    state.obecLoading = true;
    if (state.tab === "announcements") render();

    const apiUrl = (state.newsBackendUrl || "").trim();
    if (apiUrl) {
      try {
        const res = await fetch(`${apiUrl}${apiUrl.includes("?") ? "&" : "?"}action=news`, { cache: "no-store" });
        const data = await res.json();
        if (data && data.ok) {
          if (Array.isArray(data.schoolNews) && data.schoolNews.length) {
            state.announcements = data.schoolNews;
            try { localStorage.setItem(STORAGE_LOCAL_NEWS, JSON.stringify(data.schoolNews)); } catch (_) {}
          }
          if (Array.isArray(data.calendarEvents) && data.calendarEvents.length) {
            state.events = data.calendarEvents;
            try { localStorage.setItem(STORAGE_EVENTS, JSON.stringify(data.calendarEvents)); } catch (_) {}
          }
          if (Array.isArray(data.users) && data.users.length) {
            const byId = new Map(state.users.map((u) => [u.id, u]));
              data.users.forEach((u) => {
              const prev = byId.get(u.id) || {};
              const mergedUser = {
                ...prev,
                ...u,
                pinHash: u.pinHash || prev.pinHash || (u.pin ? hashUserPin(u.id, u.pin) : ""),
                avatar: (u.avatar && String(u.avatar).trim()) ? u.avatar : (prev.avatar || "")
              };
              delete mergedUser.pin;
              byId.set(u.id, mergedUser);
            });
            state.users = [...byId.values()];
            try { localStorage.setItem(STORAGE_USERS, JSON.stringify(state.users)); } catch (_) {}
            if (state.currentUser) {
              state.currentUser = state.users.find((u) => u.id === state.currentUser.id) || state.currentUser;
            }
            if (!els.login.classList.contains("hidden")) renderUserList();
          }
          if (Array.isArray(data.obecNews)) state.obecNews = data.obecNews;
          state.obecLoading = false;
          render();
          return;
        }
      } catch (_) {}
    }

    // Fallback: pull live official OBEC RSS feed directly via rss2json so OBEC news works immediately
    try {
      const rssApi = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent("https://www.obec.go.th/feed/");
      const res = await fetch(rssApi);
      const data = await res.json();
      if (data && Array.isArray(data.items)) {
        state.obecNews = data.items.slice(0, 12).map((it) => {
          const rawHtml = it.content || it.description || "";
          const imgMatch = rawHtml.match(/<img[^>]+src=["']([^"']+)["']/i);
          const cleanFull = String(rawHtml)
            .replace(/<\/(p|div|br|li|h[1-6])>/gi, "\n")
            .replace(/<[^>]*>/g, "")
            .replace(/&nbsp;/g, " ")
            .replace(/&amp;/g, "&")
            .replace(/\n{3,}/g, "\n\n")
            .trim();
          return {
            title: it.title || "",
            link: it.link || "https://www.obec.go.th",
            pubDate: (it.pubDate || "").split(" ")[0],
            summary: cleanFull.replace(/\s+/g, " ").slice(0, 140),
            content: cleanFull,
            image: it.thumbnail || (imgMatch ? imgMatch[1] : "")
          };
        });
      }
    } catch (_) {}

    state.obecLoading = false;
    if (state.tab === "announcements") render();
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxW = 720;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          let dataUrl = canvas.toDataURL("image/jpeg", 0.72);
          if (dataUrl.length > 46000) dataUrl = canvas.toDataURL("image/jpeg", 0.5);
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function openObecReaderSheet(idx) {
    const item = state.obecNews[idx];
    if (!item) return;
    haptic();
    els.sheetBody.innerHTML = `
      <div class="reader-body">
        <div class="info-meta"><span class="obec-badge">ข่าวการศึกษา สพฐ.</span>${item.pubDate || ""}</div>
        <h3 style="margin:4px 0 8px;font-size:16.5px;line-height:1.35">${item.title}</h3>
        ${item.image ? `<img class="news-thumb" src="${item.image}" alt="" />` : ""}
        <div class="reader-content">${item.content || item.summary || "ไม่มีเนื้อหาย่อในฟีดข่าว"}</div>
      </div>
      <button class="btn-primary" id="obecOpenOriginBtn">เปิดอ่านต้นฉบับบนเว็บ สพฐ. ↗</button>
      <button class="btn-secondary" id="obecCloseBtn">ปิด</button>
    `;
    els.sheetBackdrop.classList.add("open");
    document.getElementById("obecCloseBtn").onclick = closeSheet;
    document.getElementById("obecOpenOriginBtn").onclick = () => {
      window.open(item.link, "_blank", "noopener,noreferrer");
    };
  }

  function openImagePreviewSheet(src, title) {
    haptic();
    els.sheetBody.innerHTML = `
      <h3 style="margin:0 0 8px;font-size:15px">${title || "รูปภาพประกอบข่าว"}</h3>
      <img src="${src}" alt="" style="width:100%;max-height:65dvh;object-fit:contain;border-radius:14px;display:block;background:#000" />
      <button class="btn-secondary" id="imgCloseBtn">ปิด</button>
    `;
    els.sheetBackdrop.classList.add("open");
    document.getElementById("imgCloseBtn").onclick = closeSheet;
  }

  async function deleteNewsItem(id) {
    const target = state.announcements.find((a) => a.id === id);
    if (!target || !canManageNews(state.currentUser, target)) return;
    haptic();
    state.announcements = state.announcements.filter((a) => a.id !== id);
    try { localStorage.setItem(STORAGE_LOCAL_NEWS, JSON.stringify(state.announcements)); } catch (_) {}
    render();
    notifyIsland("ลบข่าวแล้ว");

    const apiUrl = (state.newsBackendUrl || "").trim();
    if (apiUrl) {
      try {
        await fetch(apiUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ action: "delete", id })
        });
      } catch (_) {}
    }
  }

  function openBroadcastNewsSheet(existingItem = null) {
    haptic();
    const u = state.currentUser;
    let attachedImage = existingItem ? (existingItem.image || "") : "";
    const esc = (v) => String(v || "").replace(/"/g, "&quot;");

    els.sheetBody.innerHTML = `
      <h3 style="margin:0 0 6px">${existingItem ? "แก้ไขข่าวประกาศ" : "แจ้งข่าวถึงครูและ ผอ. ทุกคน"}</h3>
      <div class="info-meta">ผู้แจ้ง: ${u ? `${u.name} (${u.position})` : "บุคลากรโรงเรียน"}</div>
      <input class="admin-input" id="bcTitle" placeholder="หัวข้อข่าว / ประกาศด่วน" value="${esc(existingItem?.title)}" />
      <textarea class="admin-input" id="bcBody" rows="3" placeholder="รายละเอียดข่าวที่ต้องการแจ้งทุกคน...">${existingItem?.body || ""}</textarea>
      <div style="margin-top:10px">
        <label class="admin-mini-btn" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer">
          <span>📷 แนบรูปภาพ</span>
          <input type="file" id="bcImageFile" accept="image/*" style="display:none" />
        </label>
        <button type="button" class="admin-mini-btn del ${attachedImage ? "" : "hidden"}" id="bcClearImgBtn" style="margin-left:6px">ลบรูป</button>
        <img id="bcImgPreview" class="upload-preview ${attachedImage ? "" : "hidden"}" src="${attachedImage}" alt="" />
      </div>
      <label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px">
        <input type="checkbox" id="bcUrgent" ${existingItem?.urgent ? "checked" : ""} /> ระบุเป็นข่าวด่วน (แถบสีแดง)
      </label>
      <button class="btn-primary" id="bcSendBtn">${existingItem ? "บันทึกการแก้ไข" : "ส่งข่าวและแจ้งเตือนทุกเครื่อง"}</button>
      <button class="btn-secondary" id="bcCancelBtn">ยกเลิก</button>
    `;
    els.sheetBackdrop.classList.add("open");

    const fileInput = document.getElementById("bcImageFile");
    const previewImg = document.getElementById("bcImgPreview");
    const clearImgBtn = document.getElementById("bcClearImgBtn");

    fileInput.onchange = async () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      try {
        attachedImage = await compressImageFile(f);
        previewImg.src = attachedImage;
        previewImg.classList.remove("hidden");
        clearImgBtn.classList.remove("hidden");
      } catch (_) {
        notifyIsland("ไม่สามารถอ่านไฟล์รูปนี้ได้");
      }
    };

    clearImgBtn.onclick = () => {
      attachedImage = "";
      previewImg.src = "";
      previewImg.classList.add("hidden");
      clearImgBtn.classList.add("hidden");
    };

    document.getElementById("bcCancelBtn").onclick = closeSheet;
    document.getElementById("bcSendBtn").onclick = async () => {
      const title = document.getElementById("bcTitle").value.trim();
      const body = document.getElementById("bcBody").value.trim();
      const urgent = document.getElementById("bcUrgent").checked;
      if (!title || !body) { notifyIsland("กรุณากรอกหัวข้อและรายละเอียด"); return; }

      const apiUrl = (state.newsBackendUrl || "").trim();

      if (existingItem) {
        state.announcements = state.announcements.map((a) =>
          a.id === existingItem.id ? { ...a, title, body, urgent, image: attachedImage } : a
        );
        try { localStorage.setItem(STORAGE_LOCAL_NEWS, JSON.stringify(state.announcements)); } catch (_) {}
        closeSheet();
        render();
        notifyIsland("บันทึกการแก้ไขข่าวแล้ว");
        if (apiUrl) {
          try {
            await fetch(apiUrl, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "text/plain" },
              body: JSON.stringify({ action: "edit", id: existingItem.id, title, body, urgent, image: attachedImage })
            });
          } catch (_) {}
        }
        return;
      }

      const nowStr = new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
      const newId = "news-" + Date.now();
      const newItem = {
        id: newId,
        title,
        body,
        date: `วันนี้ ${nowStr} • ${u ? u.shortName : "ครู"}`,
        author: u ? u.name : "",
        authorId: u ? u.id : "",
        position: u ? u.position : "",
        urgent,
        image: attachedImage
      };

      state.announcements = [newItem, ...state.announcements];
      try { localStorage.setItem(STORAGE_LOCAL_NEWS, JSON.stringify(state.announcements)); } catch (_) {}
      closeSheet();
      render();

      // Immediately show real OS notification banner on this device too (if permitted)
      try {
        if ("Notification" in window && Notification.permission === "granted") {
          const nTitle = (urgent ? "🚨 [ด่วน] " : "📢 ") + title;
          const nBody = `${body} — โดย ${u ? u.shortName : "ครู"}`;
          if (state.swReg && state.swReg.showNotification) {
            state.swReg.showNotification(nTitle, { body: nBody, icon: "./icons/school-logo.png" });
          } else {
            new Notification(nTitle, { body: nBody, icon: "./icons/school-logo.png" });
          }
        }
      } catch (_) {}

      if (apiUrl) {
        notifyIsland("กำลังส่งแจ้งเตือนไปทุกเครื่อง...");
        try {
          await fetch(apiUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify({
              action: "create",
              id: newId,
              title,
              body,
              author: u ? u.name : "บุคลากรโรงเรียนบ้านป่าไผ่",
              authorId: u ? u.id : "",
              position: u ? u.position : "",
              urgent,
              image: attachedImage
            })
          });
          notifyIsland("ส่งข่าวและแจ้งเตือนทุกเครื่องแล้ว!");
        } catch (_) {
          notifyIsland("บันทึกในเครื่องแล้ว (ส่งคลาวด์ไม่สำเร็จ)");
        }
      } else {
        notifyIsland("โพสต์ข่าวแล้ว");
      }
    };
  }

  // --- Main App Functions ---
  function openSheet(sys) {
    haptic();
    const isDemo = !sys.url || sys.url.includes("REPLACE_WITH_");
    const isFav = state.favorites.has(sys.id);
    els.sheetBody.innerHTML = `
      <div class="sheet-head">
        <div class="squircle squircle-sm c-${sys.color}">${iconSvg(sys.icon, 24)}</div>
        <div>
          <h3>${sys.name}</h3>
          <p>${sys.description}</p>
        </div>
      </div>
      <div class="sheet-note">
        ${
          isDemo
            ? "ตอนนี้เป็นลิงก์ตัวอย่าง — ครูธานครินทร์ (แอดมิน) สามารถใส่ลิงก์ GAS จริงได้จากหน้าตั้งค่า"
            : `พร้อมเปิดระบบ Google Apps Script ปลายทาง`
        }
      </div>
      <button class="btn-primary" id="sheetLaunchBtn">${isDemo ? "รอใส่ลิงก์ GAS จริง" : "เปิดระบบงานทันที"}</button>
      <button class="btn-secondary" id="sheetFavBtn">${isFav ? "นำออกจากรายการโปรด" : "เพิ่มในรายการโปรด"}</button>
    `;
    els.sheetBackdrop.classList.add("open");

    document.getElementById("sheetLaunchBtn").onclick = () => {
      closeSheet();
      if (isDemo) {
        notifyIsland(`รอใส่ลิงก์ GAS ของ ${sys.shortName}`);
      } else {
        notifyIsland(`กำลังเปิด ${sys.shortName}`);
        window.open(sys.url, "_blank", "noopener,noreferrer");
      }
    };
    document.getElementById("sheetFavBtn").onclick = () => {
      toggleFavorite(sys.id);
      closeSheet();
    };
  }

  function closeSheet() {
    els.sheetBackdrop.classList.remove("open");
  }
  els.sheetBackdrop.addEventListener("click", (e) => {
    if (e.target === els.sheetBackdrop) closeSheet();
  });

  function saveFavorites() {
    try { localStorage.setItem(STORAGE_FAVS, JSON.stringify([...state.favorites])); } catch (_) {}
  }

  function toggleFavorite(id, ev) {
    if (ev) ev.stopPropagation();
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      notifyIsland("นำออกจากรายการโปรดแล้ว");
    } else {
      state.favorites.add(id);
      notifyIsland("ปักหมุดในรายการโปรดแล้ว");
    }
    saveFavorites();
    render();
  }

  let activeInAppUrl = "";
  let inAppFallbackTimer = null;
  function openInAppViewer(sys) {
    haptic();
    activeInAppUrl = sys.url;
    els.inAppTitle.textContent = sys.name;
    els.inAppLoading.innerHTML = `<div class="ios-spinner"></div><span>กำลังเชื่อมต่อระบบ...</span>`;
    els.inAppLoading.classList.remove("done");
    els.inAppFrame.src = sys.url;
    els.inAppOverlay.classList.remove("hidden");
    requestAnimationFrame(() => els.inAppOverlay.classList.add("open"));
    notifyIsland(`เปิด ${sys.shortName} ในแอป`);

    clearTimeout(inAppFallbackTimer);
    inAppFallbackTimer = setTimeout(() => {
      if (!els.inAppLoading.classList.contains("done") && activeInAppUrl) {
        els.inAppLoading.innerHTML = `
          <div style="text-align:center;padding:20px;max-width:280px">
            <div style="font-size:14px;font-weight:600;color:var(--ios-text);margin-bottom:6px">เว็บปลายทางไม่อนุญาตให้ฝังในแอป</div>
            <div style="font-size:12px;margin-bottom:12px">กดปุ่มด้านล่างเพื่อเปิดใช้งานเต็มจอทันที</div>
            <button type="button" class="btn-primary" id="inAppForceOpenBtn">เปิดในเบราว์เซอร์ ↗</button>
          </div>`;
        const b = document.getElementById("inAppForceOpenBtn");
        if (b) b.onclick = () => window.open(activeInAppUrl, "_blank", "noopener,noreferrer");
      }
    }, 4500);
  }

  function closeInAppViewer() {
    haptic();
    clearTimeout(inAppFallbackTimer);
    const shouldRefreshNews = activeInAppUrl.includes("album.html") || activeInAppUrl.includes("docs.html") || activeInAppUrl.includes("attendance.html") || activeInAppUrl.includes("leave.html");
    els.inAppOverlay.classList.remove("open");
    setTimeout(() => {
      els.inAppOverlay.classList.add("hidden");
      els.inAppFrame.src = "about:blank";
      activeInAppUrl = "";
      if (shouldRefreshNews) loadLiveNews(true);
    }, 340);
  }

  // Listen for live upload notifications from album.html / docs.html iframes
  window.addEventListener("message", (e) => {
    if (e.origin !== location.origin) return;
    if (e.data && e.data.type === "BPP_ALBUM_UPLOADED") {
      playSound("success");
      notifyIsland(`อัปโหลดอัลบั้ม "${e.data.albumName}" (${e.data.count} รูป)`);
      loadLiveNews(true);
    }
    if (e.data && e.data.type === "BPP_DOC_UPLOADED") {
      playSound("success");
      notifyIsland(`บันทึกเอกสาร "${e.data.title || "ใหม่"}" แล้ว`);
      loadLiveNews(true);
    }
  });

  els.inAppFrame.addEventListener("load", () => {
    clearTimeout(inAppFallbackTimer);
    if (activeInAppUrl) els.inAppLoading.classList.add("done");
  });
  els.inAppBackBtn.addEventListener("click", closeInAppViewer);
  els.inAppReloadBtn.addEventListener("click", () => {
    if (!activeInAppUrl) return;
    haptic();
    els.inAppLoading.innerHTML = `<div class="ios-spinner"></div><span>กำลังเชื่อมต่อระบบ...</span>`;
    els.inAppLoading.classList.remove("done");
    els.inAppFrame.src = activeInAppUrl;
  });
  els.inAppExternalBtn.addEventListener("click", () => {
    if (activeInAppUrl) window.open(activeInAppUrl, "_blank", "noopener,noreferrer");
  });

  function openSystem(sys) {
    const isDemo = !sys.url || sys.url.includes("REPLACE_WITH_");
    if (isDemo) {
      openSheet(sys);
      return;
    }
    if (sys.openExternal) {
      notifyIsland(`กำลังเปิด ${sys.shortName}`);
      window.open(sys.url, "_blank", "noopener,noreferrer");
      return;
    }
    openInAppViewer(sys);
  }

  function currentRole() {
    return state.currentUser ? state.currentUser.role : "teacher";
  }

  function polarXY(cx, cy, r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function annularSectorPath(cx, cy, rInner, rOuter, startDeg, endDeg) {
    const gap = 1.2;
    const s = startDeg + gap / 2;
    const e = endDeg - gap / 2;
    const p1 = polarXY(cx, cy, rOuter, s);
    const p2 = polarXY(cx, cy, rOuter, e);
    const p3 = polarXY(cx, cy, rInner, e);
    const p4 = polarXY(cx, cy, rInner, s);
    const large = e - s > 180 ? 1 : 0;
    return [
      `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
      `A ${rOuter} ${rOuter} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
      `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
      `A ${rInner} ${rInner} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
      "Z"
    ].join(" ");
  }

  function renderRadialMenu(visible, role) {
    const cx = 210, cy = 210;
    const catDefs = [
      { id: "academic", label: "วิชาการ", color: "#2F80ED", icon: "graduationCap" },
      { id: "general", label: "ทั่วไป", color: "#8B5CF6", icon: "folder" },
      { id: "budget", label: "งบประมาณ", color: "#F59E0B", icon: "wallet" },
      { id: "personnel", label: "บุคคล", color: "#0EA5E9", icon: "calendar" }
    ];
    if (canAccessExecutive(role) && visible.some((s) => s.directorOnly)) {
      catDefs.push({ id: "executive", label: "ผู้บริหาร", color: "#D97706", icon: "barChart" });
    }

    const catSystems = {};
    catDefs.forEach((c) => {
      catSystems[c.id] = visible.filter((s) => {
        if (c.id === "executive") return Boolean(s.directorOnly);
        return !s.directorOnly && s.division === c.id;
      });
    });

    if (!state.radialCat || !catSystems[state.radialCat] || catSystems[state.radialCat].length === 0) {
      state.radialCat = (catDefs.find((c) => catSystems[c.id].length > 0) || catDefs[0]).id;
    }

    const nInner = catDefs.length;
    const innerStep = 360 / nInner;
    let activeMidDeg = 0;

    const innerWedgesHtml = catDefs.map((cat, idx) => {
      const startDeg = idx * innerStep - 90;
      const endDeg = startDeg + innerStep;
      const midDeg = (startDeg + endDeg) / 2;
      const isActive = cat.id === state.radialCat;
      if (isActive) activeMidDeg = midDeg;
      const path = annularSectorPath(cx, cy, 52, 120, startDeg, endDeg);
      const pos = polarXY(cx, cy, 86, midDeg);
      const icoBody = ICONS[cat.icon] || ICONS.folder;
      return `
        <g class="radial-inner-wedge ${isActive ? "active" : ""}" data-radial-cat="${cat.id}" role="button" tabindex="0">
          <path d="${path}" class="rw-inner-path" style="${isActive ? `--cat-col:${cat.color}` : ""}" />
          <circle cx="${pos.x.toFixed(1)}" cy="${(pos.y - 8).toFixed(1)}" r="15" fill="${cat.color}" />
          <g transform="translate(${(pos.x - 8.5).toFixed(1)}, ${(pos.y - 16.5).toFixed(1)}) scale(0.71)" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">${icoBody}</g>
          <text x="${pos.x.toFixed(1)}" y="${(pos.y + 18).toFixed(1)}" text-anchor="middle" class="rw-label ${isActive ? "active" : ""}">${cat.label}</text>
        </g>`;
    }).join("");

    const activeCatObj = catDefs.find((c) => c.id === state.radialCat) || catDefs[0];
    const outerList = catSystems[state.radialCat] || [];
    const nOut = outerList.length;
    const slotDeg = nOut <= 2 ? 56 : nOut <= 4 ? 50 : Math.min(48, 300 / nOut);
    const totalArc = nOut * slotDeg;
    const outerStartBase = activeMidDeg - totalArc / 2;

    const RADIAL_SHORT_LABELS = {
      "executive-brief": "ผู้บริหาร",
      "academic-hub": "ตารางสอน",
      saraban: "สารบรรณ",
      "doc-vault": "คลัง PDF",
      "student-care": "เยี่ยมบ้าน",
      "e-budget": "งบประมาณ",
      supervision: "นิเทศ",
      bdms: "เอกสาร",
      certificate: "เกียรติบัตร",
      "classroom-admin": "ธุรการชั้น",
      "school-admin-office": "ธุรการ ร.ร.",
      attendance: "เช็คชื่อ",
      "pr-studio": "สร้างข่าว PR",
      "bpp-album": "คลังภาพ",
      "school-lunch": "อาหารกลางวัน",
      "e-leave": "ใบลา",
      "academic-report": "คะแนน"
    };

    const outerWedgesHtml = outerList.map((sys, idx) => {
      const sDeg = outerStartBase + idx * slotDeg;
      const eDeg = sDeg + slotDeg;
      const mDeg = (sDeg + eDeg) / 2;
      const path = annularSectorPath(cx, cy, 126, 204, sDeg, eDeg);
      const pos = polarXY(cx, cy, 165, mDeg);
      const icoBody = ICONS[sys.icon] || ICONS.folder;
      const lbl = RADIAL_SHORT_LABELS[sys.id] || (sys.shortName.length > 11 ? sys.shortName.slice(0, 10) + "…" : sys.shortName);
      return `
        <g class="radial-outer-wedge" data-open="${sys.id}" role="button" tabindex="0" style="animation-delay:${idx * 28}ms">
          <path d="${path}" class="rw-outer-path" style="--cat-col:${activeCatObj.color}" />
          <circle cx="${pos.x.toFixed(1)}" cy="${(pos.y - 9).toFixed(1)}" r="16" fill="${activeCatObj.color}" />
          <g transform="translate(${(pos.x - 9).toFixed(1)}, ${(pos.y - 18).toFixed(1)}) scale(0.75)" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">${icoBody}</g>
          <text x="${pos.x.toFixed(1)}" y="${(pos.y + 18).toFixed(1)}" text-anchor="middle" class="rw-outer-label">${lbl}</text>
        </g>`;
    }).join("");

    return `
      <div class="radial-menu-card">
        <svg class="radial-svg" viewBox="0 0 420 420" role="group" aria-label="เมนูวงแหวนแบ่งตามหมวดหมู่">
          <g class="radial-outer-group">${outerWedgesHtml}</g>
          <g class="radial-inner-group">${innerWedgesHtml}</g>
          <g class="radial-center-hub">
            <circle cx="${cx}" cy="${cy}" r="45" class="rw-center-circle" />
            <circle cx="${cx}" cy="${cy - 14}" r="5" fill="${activeCatObj.color}" />
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" class="rw-center-title">${activeCatObj.label}</text>
            <text x="${cx}" y="${cy + 20}" text-anchor="middle" class="rw-center-sub">${outerList.length} ระบบ</text>
          </g>
        </svg>
        <div class="radial-hint">แตะวงในเพื่อเปลี่ยนหมวด • แตะวงนอกเพื่อเปิดระบบทันที</div>
      </div>`;
  }

  function renderDivisionCards(role) {
    const cards = [
      { id: "general", title: "บริหารทั่วไป", tone: "tone-sky", icon: "folder" },
      { id: "academic", title: "วิชาการ", tone: "tone-cyan", icon: "graduationCap" },
      { id: "personnel", title: "บุคคล", tone: "tone-lavender", icon: "users" },
      { id: "budget", title: "งบประมาณ", tone: "tone-apricot", icon: "wallet" }
    ];
    return `
      <div class="section-header sky-div-head">
        <h2 class="section-title sky-section-title">กลุ่มงานของฉัน</h2>
        <button type="button" class="sky-see-all-btn" data-div="all">${state.division === "all" ? "ดูทั้งหมด" : "แสดงทั้งหมด"} <span>›</span></button>
      </div>
      <div class="pastel-cat-grid" role="tablist" aria-label="กลุ่มงานของฉัน">
        ${cards
          .map((c) => {
            const cnt = filterSystems(state.systems, {
              division: c.id,
              query: "",
              role,
              favoritesOnly: false,
              favoritesSet: state.favorites
            }).length;
            const isActive = state.division === c.id;
            return `
              <button type="button" class="pastel-cat-card ${c.tone} ${isActive ? "active" : ""}" data-div="${c.id}" role="tab" aria-selected="${isActive}">
                <span class="pastel-cat-ico">${iconSvg(c.icon, 20)}</span>
                <span class="pastel-cat-title">${c.title}</span>
                <span class="pastel-cat-pill">${cnt} ระบบ</span>
              </button>`;
          })
          .join("")}
      </div>`;
  }

  function renderForYouCarousel(role) {
    const allAllowed = filterSystems(state.systems, {
      division: "all",
      query: "",
      role,
      favoritesOnly: false,
      favoritesSet: state.favorites
    });
    const byId = new Map(allAllowed.map((s) => [s.id, s]));
    const dailyShortcuts = [
      { id: "saraban", label: "สารบรรณ AI", icon: "fileCheck" },
      { id: "bdms", label: "เอกสารธุรการ", icon: "folder" },
      { id: "e-leave", label: "ใบลาออนไลน์", icon: "calendar" },
      { id: "pr-studio", label: "สร้างข่าว PR", icon: "image" }
    ].filter((x) => byId.has(x.id));

    const secondaryShortcuts = [
      { id: "attendance", label: "เช็คชื่อเด็ก", icon: "users" },
      { id: "supervision", label: "นิเทศภายใน", icon: "clipboardCheck" },
      { id: "e-budget", label: "e-Budget", icon: "wallet" },
      { id: "doc-vault", label: "คลังเอกสาร", icon: "fileCheck" }
    ].filter((x) => byId.has(x.id));

    if (!dailyShortcuts.length) return "";

    return `
      <div class="section-header sky-foryou-head">
        <div>
          <h2 class="section-title sky-section-title">สำหรับคุณ</h2>
          <p class="sky-section-caption">ทางลัดงานประจำวัน • ปัดเพื่อดูเพิ่มเติม</p>
        </div>
      </div>
      <div class="foryou-carousel">
        <div class="foryou-card theme-sky">
          <div class="foryou-card-top">
            <span class="foryou-brand">BPP Connect ✦</span>
            <span class="foryou-badge">ใช้บ่อยทุกวัน</span>
          </div>
          <h3 class="foryou-headline">ทางลัดระบบประจำวัน<br><span>ครบ จบในแตะเดียว</span></h3>
          <div class="foryou-shortcuts">
            ${dailyShortcuts
              .map(
                (item) => `
                <button type="button" class="foryou-pill" data-open="${item.id}">
                  <span class="foryou-pill-ico">${iconSvg(item.icon, 15)}</span>
                  <span class="foryou-pill-label">${item.label}</span>
                  <span class="foryou-pill-arr">›</span>
                </button>`
              )
              .join("")}
          </div>
        </div>
        ${
          secondaryShortcuts.length
            ? `
          <div class="foryou-card theme-lavender">
            <div class="foryou-card-top">
              <span class="foryou-brand">งานโรงเรียน ✦</span>
              <span class="foryou-badge">แนะนำ</span>
            </div>
            <h3 class="foryou-headline">เอกสาร นิเทศ<br><span>&amp; บริหารงบประมาณ</span></h3>
            <div class="foryou-shortcuts">
              ${secondaryShortcuts
                .map(
                  (item) => `
                  <button type="button" class="foryou-pill" data-open="${item.id}">
                    <span class="foryou-pill-ico">${iconSvg(item.icon, 15)}</span>
                    <span class="foryou-pill-label">${item.label}</span>
                    <span class="foryou-pill-arr">›</span>
                  </button>`
                )
                .join("")}
            </div>
          </div>`
            : ""
        }
      </div>`;
  }

  function renderHome() {
    const role = currentRole();
    const visible = filterSystems(state.systems, {
      division: state.division,
      query: state.query,
      role,
      favoritesOnly: false,
      favoritesSet: state.favorites
    });

    const pinnedList = filterSystems(state.systems, {
      division: "all",
      query: "",
      role,
      favoritesOnly: true,
      favoritesSet: state.favorites
    }).slice(0, 4);

    const isSearching = Boolean(state.query.trim());
    const showPinned = state.division === "all" && !isSearching && pinnedList.length > 0;
    const isListMode = state.division !== "all" || isSearching;

    const divisionCardsHtml = !isSearching ? renderDivisionCards(role) : "";
    const forYouHtml = state.division === "all" && !isSearching ? renderForYouCarousel(role) : "";

    const pinnedHtml = showPinned
      ? `
        <div class="section-header">
          <h2 class="section-title sky-section-title">เมนูลัดใช้บ่อย</h2>
          <span class="section-sub">แตะ 1 ครั้งเปิดทันที</span>
        </div>
        <div class="ios-widget-card pinned-dock-card">
          <div class="pinned-strip">
            ${pinnedList
              .map(
                (s) => `
                <button class="pinned-item" data-open="${s.id}">
                  <div class="squircle c-${s.color}">
                    ${iconSvg(s.icon, 25)}
                    <span class="star-badge">${starSvg(true, 10)}</span>
                  </div>
                  <span class="icon-label">${s.shortName}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>`
      : "";

    const isRadial = (state.menuView || localStorage.getItem("bpp_connect_menu_view_v1") || "radial") === "radial" && !state.jiggleMode;
    const currentDivLabel = config.divisions.find((d) => d.id === state.division)?.label || "ทั้งหมด";
    const sectionHeading = state.division === "all" ? "เมนูระบบงานทั้งหมด" : `ฝ่ายบริหารงาน${currentDivLabel}`;

    let bodyHtml = "";
    if (visible.length === 0) {
      bodyHtml = `<div class="empty-state">ไม่พบระบบงานที่ค้นหา</div>`;
    } else if (!isListMode) {
      bodyHtml = `
        <div class="section-header">
          <h2 class="section-title sky-section-title">${sectionHeading} <span class="section-count-pill">${visible.length}</span></h2>
          <div style="display:flex;gap:6px;align-items:center">
            <button type="button" class="admin-mini-btn" id="toggleMenuViewBtn">${isRadial ? "⊞ ตาราง" : "🎡 วงแหวน"}</button>
            ${!isRadial ? `<button type="button" class="admin-mini-btn" id="toggleJiggleBtn">${state.jiggleMode ? "เสร็จสิ้น ✓" : "จัดหมุด"}</button>` : ""}
          </div>
        </div>
        ${isRadial ? renderRadialMenu(visible, role) : `
        <div class="apps-grid ${state.jiggleMode ? "jiggle-active" : ""}">
          ${visible
            .map((s, i) => {
              const isFav = state.favorites.has(s.id);
              const divName = config.divisions.find((d) => d.id === s.division)?.label || "";
              return `
                <div class="grid-card" style="animation-delay:${i * 22}ms" data-open="${s.id}" role="button" tabindex="0">
                  ${s.directorOnly ? '<span class="director-tag">ผู้บริหาร</span>' : ""}
                  ${state.jiggleMode ? `<span class="jiggle-pin-badge ${isFav ? "pinned" : ""}">${isFav ? "★" : "+"}</span>` : ""}
                  <div class="squircle squircle-lg c-${s.color}">
                    ${iconSvg(s.icon, 26)}
                  </div>
                  <span class="icon-label">${s.shortName}</span>
                  ${divName ? `<span class="grid-sub-tag">${divName}</span>` : ""}
                </div>`;
            })
            .join("")}
        </div>`}`;
    } else {
      bodyHtml = `
        <div class="section-header">
          <h2 class="section-title sky-section-title">${sectionHeading}</h2>
          <span class="section-sub">${visible.length} ระบบ</span>
        </div>
        <div class="apps-list">
          ${visible
            .map((s, i) => {
              const isFav = state.favorites.has(s.id);
              return `
                <div class="list-card" style="animation-delay:${i * 26}ms" data-open="${s.id}" role="button" tabindex="0">
                  <div class="squircle squircle-sm c-${s.color}">
                    ${iconSvg(s.icon, 22)}
                  </div>
                  <div class="list-info">
                    <h3>${s.name}</h3>
                    <p>${s.description}</p>
                  </div>
                  <div class="list-actions">
                    <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${s.id}" aria-label="ติดดาวรายการโปรด">
                      ${starSvg(isFav, 18)}
                    </button>
                    ${chevronSvg()}
                  </div>
                </div>`;
            })
            .join("")}
        </div>`;
    }

    const staffHtml = state.division === "all" && !isSearching ? renderGreetingAndStaff() : "";
    const calendarHtml = state.division === "all" && !isSearching ? `<div id="calAnchor">${renderCalendarWidget()}</div>` : "";

    els.main.innerHTML = `
      ${divisionCardsHtml}
      ${forYouHtml}
      ${bodyHtml}
      ${staffHtml}
      ${calendarHtml}
      ${pinnedHtml}
      <div class="gas-badge">
        <span>BPP Connect v${config.appVersion || "4.0.0"}</span>
        <span>•</span>
        <button type="button" class="footer-guide-link" id="openUserManualBtn">📖 คู่มือใช้งาน</button>
      </div>`;
  }

  function renderFavorites() {
    const favs = filterSystems(state.systems, {
      division: "all",
      query: state.query,
      role: currentRole(),
      favoritesOnly: true,
      favoritesSet: state.favorites
    });

    els.main.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">รายการโปรดของฉัน</h2>
        <span class="section-sub">${favs.length} ระบบ</span>
      </div>
      ${
        favs.length === 0
          ? '<div class="empty-state">ยังไม่มีรายการโปรด<br>เลือกฝ่ายบริหารแล้วแตะรูปดาวเพื่อปักหมุด</div>'
          : `<div class="apps-list">
              ${favs
                .map(
                  (s, i) => `
                  <div class="list-card" style="animation-delay:${i * 26}ms" data-open="${s.id}">
                    <div class="squircle squircle-sm c-${s.color}">${iconSvg(s.icon, 22)}</div>
                    <div class="list-info">
                      <h3>${s.name}</h3>
                      <p>${s.description}</p>
                    </div>
                    <div class="list-actions">
                      <button class="fav-btn active" data-fav="${s.id}">${starSvg(true, 18)}</button>
                      ${chevronSvg()}
                    </div>
                  </div>`
                )
                .join("")}
            </div>`
      }`;
  }

  function renderAnnouncements() {
    const isObec = state.newsSubTab === "obec";
    if (isObec && state.obecNews.length === 0 && !state.obecLoading) {
      loadLiveNews(false);
    }

    const segHtml = `
      <div class="ios-segmented" role="tablist">
        <button class="seg-btn ${!isObec ? "active" : ""}" data-newstab="school">ข่าวโรงเรียน</button>
        <button class="seg-btn ${isObec ? "active" : ""}" data-newstab="obec">ข่าว สพฐ.</button>
      </div>`;

    if (!isObec) {
      const fbOpen = Boolean(state.fbFeedOpen);
      els.main.innerHTML = `
        <div class="section-header">
          <h2 class="section-title">ข่าวสารและประกาศ</h2>
          <button class="admin-mini-btn" id="refreshNewsBtn">รีเฟรช</button>
        </div>
        ${segHtml}
        <div class="school-channels-grid">
          <a class="channel-card fb" href="https://www.facebook.com/bannpapai.school" target="_blank" rel="noopener">
            <div class="channel-ico">f</div>
            <div class="channel-text">
              <strong>เพจ Facebook โรงเรียน</strong>
              <span>bannpapai.school ↗</span>
            </div>
          </a>
          <a class="channel-card web" href="https://www.banpaphai.ac.th" target="_blank" rel="noopener">
            <div class="channel-ico">🌐</div>
            <div class="channel-text">
              <strong>เว็บไซต์โรงเรียน</strong>
              <span>banpaphai.ac.th ↗</span>
            </div>
          </a>
        </div>
        <div class="fb-preview-card">
          <div class="fb-preview-head">
            <span>📣 ฟีดข่าวเพจโรงเรียนบ้านป่าไผ่ (Facebook)</span>
            <button type="button" class="admin-mini-btn" id="toggleFbFeedBtn">${fbOpen ? "ซ่อนฟีด" : "เปิดดูในแอป"}</button>
          </div>
          ${fbOpen ? `
            <div class="fb-iframe-wrap">
              <iframe
                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fbannpapai.school&tabs=timeline&width=340&height=420&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false"
                width="100%" height="420" style="border:none;overflow:hidden;border-radius:12px" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
            </div>` : ""}
        </div>
        <button class="btn-primary" id="openBroadcastBtn" style="margin:0 0 14px">+ แจ้งข่าวถึงครูและ ผอ. ทุกคน</button>
        ${state.announcements
          .map(
            (a, i) => {
              const safeImg = fixDriveImgUrl(a.image);
              return `
            <div class="info-card ${a.urgent ? "urgent" : ""}" style="animation-delay:${i * 28}ms">
              <h3>${a.title}</h3>
              <div class="info-meta">${formatNewsDate(a.date)}</div>
              <p>${a.body}</p>
              ${safeImg ? `<img class="news-thumb" src="${safeImg}" data-img-preview="${a.id}" onerror="this.style.display='none'" alt="" />` : ""}
              ${
                canManageNews(state.currentUser, a)
                  ? `<div class="news-card-foot">
                      <button class="admin-mini-btn" data-news-edit="${a.id}">แก้ไข</button>
                      <button class="admin-mini-btn del" data-news-del="${a.id}">ลบข่าว</button>
                    </div>`
                  : ""
              }
            </div>`;
            }
          )
          .join("")}`;
    } else {
      els.main.innerHTML = `
        <div class="section-header">
          <h2 class="section-title">ข่าวการศึกษา สพฐ.</h2>
          <button class="admin-mini-btn" id="refreshNewsBtn">โหลดใหม่</button>
        </div>
        ${segHtml}
        ${
          state.obecLoading
            ? '<div class="sky-skel" style="height:82px;margin-bottom:10px"></div><div class="sky-skel" style="height:82px"></div>'
            : state.obecNews.length === 0
              ? '<div class="empty-state">ไม่สามารถดึงข่าว สพฐ. ได้ชั่วคราว กดปุ่มโหลดใหม่</div>'
              : state.obecNews
                  .map(
                    (n, i) => `
                    <div class="info-card obec-card" style="animation-delay:${i * 25}ms" data-obec-idx="${i}">
                      <div class="info-meta"><span class="obec-badge">สพฐ.</span>${n.pubDate || "ข่าวล่าสุด"}</div>
                      <h3>${n.title}</h3>
                      ${n.image ? `<img class="news-thumb" src="${n.image}" alt="" />` : ""}
                      ${n.summary ? `<p style="margin-top:6px">${n.summary}...</p>` : ""}
                    </div>`
                  )
                  .join("")
        }`;
    }
  }

  // --- Admin Student Database Manager (Import DMC CSV / Add / Edit / Delete) ---
  function openAdminStudentFormSheet(existing = null) {
    if (!isAdminUser(state.currentUser) || !window.BPP_STUDENTS_HELPER) return;
    haptic();
    const s = existing || { id: "", code: "", grade: "ป.1", room: "1", gender: "ช", prefix: "เด็กชาย", firstName: "", lastName: "" };
    const grades = window.BPP_GRADE_ORDER || ["อ.2", "อ.3", "ป.1", "ป.2", "ป.3", "ป.4", "ป.5", "ป.6"];
    els.sheetBody.innerHTML = `
      <h3 style="margin:0 0 10px">${existing ? "แก้ไขข้อมูลนักเรียน" : "เพิ่มนักเรียนใหม่"}</h3>
      <select class="admin-select" id="stuGrade">
        ${grades.map((g) => `<option value="${g}" ${s.grade === g ? "selected" : ""}>ชั้น ${g}</option>`).join("")}
      </select>
      <select class="admin-select" id="stuGender">
        <option value="ช" ${s.gender === "ช" ? "selected" : ""}>ชาย (เด็กชาย)</option>
        <option value="ญ" ${s.gender === "ญ" ? "selected" : ""}>หญิง (เด็กหญิง)</option>
      </select>
      <input class="admin-input" id="stuCode" placeholder="เลขประจำตัวนักเรียน 4 หลัก (เช่น 2094)" value="${s.code}" />
      <input class="admin-input" id="stuFirst" placeholder="ชื่อจริง" value="${s.firstName}" />
      <input class="admin-input" id="stuLast" placeholder="นามสกุล" value="${s.lastName}" />
      <button type="button" class="btn-primary" id="stuSaveBtn">${existing ? "บันทึกการแก้ไข" : "เพิ่มนักเรียน"}</button>
      <button type="button" class="btn-secondary" id="stuCancelBtn">ยกเลิก</button>
    `;
    els.sheetBackdrop.classList.add("open");
    document.getElementById("stuCancelBtn").onclick = closeSheet;
    document.getElementById("stuSaveBtn").onclick = () => {
      const firstName = document.getElementById("stuFirst").value.trim();
      const lastName = document.getElementById("stuLast").value.trim();
      const grade = document.getElementById("stuGrade").value;
      const gender = document.getElementById("stuGender").value;
      const code = document.getElementById("stuCode").value.trim() || String(Date.now()).slice(-4);
      if (!firstName) { notifyIsland("กรุณากรอกชื่อนักเรียน"); return; }

      const list = window.BPP_STUDENTS_HELPER.loadStudents();
      const entry = {
        id: existing ? existing.id : (code || `stu-${Date.now()}`),
        code,
        grade,
        room: "1",
        gender,
        prefix: gender === "ญ" ? "เด็กหญิง" : "เด็กชาย",
        firstName,
        lastName
      };
      const next = existing
        ? list.map((x) => (x.id === existing.id ? entry : x))
        : [...list, entry];
      window.BPP_STUDENTS_HELPER.saveStudents(next);
      closeSheet();
      playSound("success");
      notifyIsland(existing ? `แก้ไข ${entry.prefix}${firstName} แล้ว` : `เพิ่ม ${entry.prefix}${firstName} (${grade}) แล้ว`);
      render();
    };
  }

  function openAdminStudentListSheet() {
    if (!isAdminUser(state.currentUser) || !window.BPP_STUDENTS_HELPER) return;
    haptic();
    let filterGrade = "all";
    let query = "";

    function drawList() {
      const list = window.BPP_STUDENTS_HELPER.loadStudents();
      const grades = ["all", ...(window.BPP_GRADE_ORDER || []).filter((g) => list.some((s) => s.grade === g))];
      const q = query.trim().toLowerCase();
      const shown = list.filter((s) => {
        if (filterGrade !== "all" && s.grade !== filterGrade) return false;
        if (!q) return true;
        return `${s.firstName} ${s.lastName} ${s.code} ${s.grade}`.toLowerCase().includes(q);
      });

      els.sheetBody.innerHTML = `
        <h3 style="margin:0 0 8px">รายชื่อนักเรียนทั้งหมด (${list.length} คน)</h3>
        <input class="admin-input" id="stuSearchBox" placeholder="ค้นหาชื่อ หรือรหัสนักเรียน..." value="${query}" style="margin-top:0" />
        <div style="display:flex;gap:6px;overflow-x:auto;padding:8px 0 6px">
          ${grades.map((g) => `<button type="button" class="admin-mini-btn" data-sgrade="${g}" style="${filterGrade === g ? "background:var(--ios-blue);color:#fff" : ""}">${g === "all" ? "ทั้งหมด" : g}</button>`).join("")}
        </div>
        <div style="max-height:46vh;overflow-y:auto;margin:6px 0 10px">
          ${shown.map((s) => `
            <div class="admin-sys-row">
              <div style="min-width:0;flex:1">
                <strong style="font-size:13px">${s.prefix}${s.firstName} ${s.lastName}</strong>
                <div class="info-meta" style="margin:0">ชั้น ${s.grade} • รหัส ${s.code}</div>
              </div>
              <button type="button" class="admin-mini-btn" data-stu-edit="${s.id}">แก้</button>
              <button type="button" class="admin-mini-btn del" data-stu-del="${s.id}">ลบ</button>
            </div>`).join("") || `<div style="text-align:center;padding:18px;font-size:12.5px;color:var(--ios-secondary)">ไม่พบรายชื่อนักเรียน</div>`}
        </div>
        <button type="button" class="btn-secondary" id="stuListCloseBtn">ปิด</button>
      `;

      document.getElementById("stuListCloseBtn").onclick = closeSheet;
      const box = document.getElementById("stuSearchBox");
      box.oninput = (e) => { query = e.target.value; drawList(); };
      els.sheetBody.querySelectorAll("[data-sgrade]").forEach((b) => {
        b.onclick = () => { filterGrade = b.dataset.sgrade; drawList(); };
      });
      els.sheetBody.querySelectorAll("[data-stu-edit]").forEach((b) => {
        b.onclick = () => {
          const target = list.find((x) => x.id === b.dataset.stuEdit);
          if (target) openAdminStudentFormSheet(target);
        };
      });
      els.sheetBody.querySelectorAll("[data-stu-del]").forEach((b) => {
        b.onclick = () => {
          const next = list.filter((x) => x.id !== b.dataset.stuDel);
          window.BPP_STUDENTS_HELPER.saveStudents(next);
          notifyIsland("ลบรายชื่อนักเรียนแล้ว");
          drawList();
          render();
        };
      });
    }

    els.sheetBackdrop.classList.add("open");
    drawList();
  }

  els.main.addEventListener("change", (e) => {
    if (e.target.id !== "adminImportStuCsv" || !isAdminUser(state.currentUser) || !window.BPP_STUDENTS_HELPER) return;
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = window.BPP_STUDENTS_HELPER.parseCsv(String(reader.result || ""));
      if (!parsed.length) {
        notifyIsland("ไม่พบรายชื่อนักเรียนในไฟล์ CSV กรุณาตรวจสอบรูปแบบไฟล์ DMC");
        return;
      }
      window.BPP_STUDENTS_HELPER.saveStudents(parsed);
      playSound("success");
      notifyIsland(`นำเข้าฐานข้อมูลนักเรียนสำเร็จ ${parsed.length} คน!`);
      render();
    };
    reader.readAsText(file, "UTF-8");
  });

  function renderSettings() {
    const u = state.currentUser;
    const isAdmin = isAdminUser(u);
    const isDark = state.theme === "dark";

    const stuHelper = window.BPP_STUDENTS_HELPER;
    const stuList = stuHelper ? stuHelper.loadStudents() : [];
    const stuGradesSummary = stuList.length
      ? (window.BPP_GRADE_ORDER || [])
          .map((g) => {
            const c = stuList.filter((s) => s.grade === g).length;
            return c ? `${g}: ${c}` : "";
          })
          .filter(Boolean)
          .join(" • ")
      : "ยังไม่มีข้อมูล";

    const adminHtml = isAdmin
      ? `
        <div class="settings-group-label">เครื่องมือผู้ดูแลระบบ (เฉพาะแอดมิน)</div>
        <div class="info-card settings-acc-group">
          <details class="settings-acc">
            <summary>👨‍🎓 ฐานข้อมูลนักเรียน (${stuList.length} คน) <span class="acc-chev">›</span></summary>
            <div class="settings-acc-body">
              <div class="info-meta" style="margin-bottom:8px">${stuGradesSummary}</div>
              <label class="btn-primary" style="display:block;text-align:center;cursor:pointer">
                📂 นำเข้าไฟล์รายชื่อนักเรียน (.csv / DMC ปีใหม่)
                <input type="file" id="adminImportStuCsv" accept=".csv,text/csv" style="display:none" />
              </label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
                <button type="button" class="btn-secondary" id="adminAddStuBtn" style="margin:0">+ เพิ่มนักเรียน</button>
                <button type="button" class="btn-secondary" id="adminManageStuBtn" style="margin:0">📋 แก้ไข / ลบ</button>
              </div>
              <button type="button" class="btn-secondary" id="adminResetStuBtn" style="margin-top:8px;font-size:12px">รีเซ็ตกลับรายชื่อตั้งต้น (${(window.BPP_DEFAULT_STUDENTS || []).length} คน)</button>
            </div>
          </details>
          <details class="settings-acc">
            <summary>👥 จัดการผู้ใช้งานและรหัส PIN (${state.users.length} คน) <span class="acc-chev">›</span></summary>
            <div class="settings-acc-body">
              <button class="btn-primary" id="adminAddUserBtn">+ เพิ่มผู้ใช้งานใหม่</button>
              <div style="margin-top:10px">
                ${state.users
                  .map(
                    (usr) => `
                    <div class="admin-sys-row">
                      <div style="min-width:0;flex:1">
                        <strong style="font-size:13px">${usr.name}</strong>
                        <div class="info-meta" style="margin:0">${usr.position} • รหัส PIN: เข้ารหัสแล้ว 🔒</div>
                      </div>
                      <button class="admin-mini-btn" data-adm-usr-edit="${usr.id}">แก้/รหัส</button>
                      ${usr.id !== "thanakarin" ? `<button class="admin-mini-btn del" data-adm-usr-del="${usr.id}">ลบ</button>` : ""}
                    </div>`
                  )
                  .join("")}
              </div>
            </div>
          </details>
          <details class="settings-acc">
            <summary>⚙️ จัดการระบบงาน & เชื่อมต่อคลาวด์ (${state.systems.length} ระบบ) <span class="acc-chev">›</span></summary>
            <div class="settings-acc-body">
              <button class="btn-primary" id="adminAddSysBtn">+ เพิ่มระบบงานใหม่</button>
              <div style="margin-top:10px">
                ${state.systems
                  .map(
                    (s) => `
                    <div class="admin-sys-row">
                      <div style="min-width:0;flex:1">
                        <strong style="font-size:13px">${s.shortName}</strong>
                        <div class="info-meta" style="margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s.url.startsWith("./") ? "ระบบในแอป (โหลดทันที)" : "เชื่อมลิงก์ภายนอกแล้ว"}</div>
                      </div>
                      <button class="admin-mini-btn" data-adm-edit="${s.id}">แก้ไข</button>
                      <button class="admin-mini-btn del" data-adm-del="${s.id}">ลบ</button>
                    </div>`
                  )
                  .join("")}
              </div>
              <div style="margin-top:12px;padding-top:10px;border-top:0.5px solid var(--ios-sep)">
                <strong style="font-size:13px">เชื่อมต่อแจ้งเตือน Push & ข่าวคลาวด์</strong>
                <input class="admin-input" id="newsApiInput" placeholder="ลิงก์ GAS หลังบ้านข่าว" value="${state.newsBackendUrl}" />
                <input class="admin-input" id="oneSignalInput" placeholder="OneSignal App ID" value="${state.oneSignalAppId}" />
                <input class="admin-input" id="remoteUrlInput" placeholder="ลิงก์ซิงก์รายการระบบ JSON (ถ้ามี)" value="${state.remoteConfigUrl}" />
                <button class="btn-secondary" id="saveRemoteUrlBtn">บันทึกการเชื่อมต่อคลาวด์</button>
                <button class="btn-secondary" id="exportConfigBtn">คัดลอก apps-config.js</button>
              </div>
            </div>
          </details>
          <details class="settings-acc">
            <summary>💾 สำรองและกู้คืนข้อมูลทั้งโรงเรียน (1-Click Backup) <span class="acc-chev">›</span></summary>
            <div class="settings-acc-body">
              <div class="info-meta" style="margin-bottom:8px">สำรองข้อมูลทุกระบบ (นักเรียน เช็คชื่อ คะแนน e-Budget นิเทศ ตารางสอน วPA/SAR ธุรการ) เป็นไฟล์เก็บไว้ในเครื่องหรือ Google Drive</div>
              <button type="button" class="btn-primary" id="exportFullBackupBtn" style="margin-top:0">⬇️ ดาวน์โหลดไฟล์สำรองทั้งหมด (.json)</button>
              <button type="button" class="btn-secondary" id="exportSummaryCsvBtn">📊 ส่งออกตารางสรุปนักเรียน & ระบบ (.csv Excel)</button>
              <label class="btn-secondary" style="display:block;text-align:center;cursor:pointer">
                ⬆️ กู้คืนข้อมูลจากไฟล์สำรอง (.json)
                <input type="file" id="importFullBackupInput" accept=".json,application/json" style="display:none" />
              </label>
            </div>
          </details>
        </div>`
      : "";

    const notifStatus = state.pushSubId
      ? "✅ เชื่อมต่อแจ้งเตือนเรียบร้อยแล้ว"
      : "Notification" in window
        ? Notification.permission === "granted"
          ? "อนุญาตในเครื่องแล้ว (แตะปุ่มด้านล่างเพื่อซิงก์)"
          : Notification.permission === "denied"
            ? "ถูกปิดไว้ในการตั้งค่าเครื่อง"
            : "ยังไม่ได้เปิดรับแจ้งเตือน"
        : "บน iPhone ให้เพิ่มลงหน้าจอโฮมก่อน";

    els.main.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">การตั้งค่า</h2>
        <span class="section-sub">v${config.appVersion || "2.8.0"}</span>
      </div>
      ${
        u
          ? `<div class="info-card profile-hero-card">
              <div class="profile-card">
                ${renderAvatarHtml(u)}
                <div style="flex:1;min-width:0">
                  <h3>${u.name}</h3>
                  <div class="info-meta" style="margin:0">${u.position}</div>
                </div>
              </div>
              <button class="btn-secondary" id="editSelfProfileBtn" style="margin-top:12px">✏️ แก้ไขโปรไฟล์ / เปลี่ยนรหัส PIN</button>
            </div>`
          : ""
      }

      <div class="settings-group-label">คู่มือและความช่วยเหลือ</div>
      <div class="info-card manual-banner-card">
        <div class="manual-banner-row">
          <div class="manual-ico">📖</div>
          <div style="flex:1;min-width:0">
            <strong>คู่มือการใช้งานแอป BPP Connect</strong>
            <div class="info-meta" style="margin:2px 0 0">แนะนำวิธีใช้ทุกระบบ การส่งใบลา เช็คชื่อ บันทึกคะแนน และติดตั้งบนมือถือ</div>
          </div>
        </div>
        <button class="btn-primary" id="openUserManualBtn" style="margin-top:10px">เปิดคู่มือการใช้งานแอป</button>
      </div>

      <div class="settings-group-label">การแสดงผลและการแจ้งเตือน</div>
      <div class="info-card">
        <div class="settings-row">
          <div>
            <strong>โหมดมืด (Dark Mode)</strong>
            <div class="info-meta" style="margin:0">สลับธีมสว่าง / มืดสบายตา</div>
          </div>
          <button class="ios-switch ${isDark ? "on" : ""}" id="darkModeToggle" role="switch" aria-checked="${isDark}" aria-label="สลับโหมดมืด"></button>
        </div>
        <div class="settings-row">
          <div>
            <strong>เสียงเอฟเฟค iOS</strong>
            <div class="info-meta" style="margin:0">เสียงแตะปุ่มเบาๆ</div>
          </div>
          <button class="ios-switch ${state.soundEnabled ? "on" : ""}" id="soundToggle" role="switch" aria-checked="${state.soundEnabled}" aria-label="เปิดปิดเสียงเอฟเฟค"></button>
        </div>
        <div class="settings-row" style="display:block">
          <strong>สีหลักของแอป</strong>
          <div class="swatch-row">
            ${ACCENTS.map(
              (a) => `<button class="swatch-btn ${state.accent === a.hex ? "active" : ""}" data-accent="${a.hex}" style="background:${a.hex}" title="${a.label}" aria-label="${a.label}"></button>`
            ).join("")}
          </div>
        </div>
        <div class="settings-row" style="display:block;border-bottom:none;padding-bottom:2px">
          <strong>แจ้งเตือนข่าวบนมือถือ (Push)</strong>
          <div class="info-meta" style="margin:2px 0 8px">${notifStatus}</div>
          <button class="btn-secondary" id="enablePushBtn" style="margin:0">🔔 เปิดรับการแจ้งเตือน (iPhone / Android)</button>
        </div>
      </div>

      ${adminHtml}

      <div class="settings-group-label">ระบบและบัญชี</div>
      <div class="info-card">
        <button class="btn-primary" id="checkUpdateBtn" style="margin-top:0">🔄 ตรวจหาอัปเดตล่าสุด (v${config.appVersion || "2.8.0"})</button>
        <button class="btn-danger" id="logoutBtn">ออกจากระบบ / เปลี่ยนผู้ใช้งาน</button>
      </div>`;
  }

  function openUserManualSheet() {
    haptic();
    const guides = [
      {
        ico: "🏠",
        title: "หน้าหลัก & เมนูลัดใช้บ่อย",
        body: "แตะไอคอนระบบงาน 1 ครั้งเพื่อเปิดใช้งานได้ทันทีโดยไม่ต้องล็อกอินซ้ำ • กดปุ่ม 'จัดหมุด' หรือแตะค้างที่ไอคอนเพื่อปักหมุดระบบที่ใช้บ่อยขึ้นด้านบนสุด • เลือกแท็บฝ่ายบริหารด้านบนเพื่อกรองดูเฉพาะฝ่าย"
      },
      {
        ico: "📰",
        title: "ข่าวโรงเรียน, Facebook, เว็บไซต์ & ข่าว สพฐ.",
        body: "ไปที่แท็บ 'ข่าวสาร' ด้านล่าง • ในแท็บ 'ข่าวโรงเรียน' สามารถเปิดเพจ Facebook โรงเรียน (bannpapai.school), เว็บไซต์โรงเรียน (banpaphai.ac.th) และกด '+ แจ้งข่าวถึงครูและ ผอ. ทุกคน' เพื่อส่งแจ้งเตือนเข้ามือถือทุกคนได้ทันที • สลับไปแท็บ 'ข่าว สพฐ.' เพื่ออ่านข่าวจาก สพฐ."
      },
      {
        ico: "📁",
        title: "ระบบเอกสารธุรการ (โหลดไวทันที)",
        body: "ค้นหาเอกสารตามชื่อเรื่อง/เลขที่/ผู้บันทึก หรือกรองตามหมวดหมู่ (ภายใน/ภายนอก) • กด '+ เพิ่มเอกสาร' เพื่อแนบไฟล์ PDF, Word, Excel หรือรูปจากมือถืออัปโหลดเข้า Google Drive ได้เลย • กดปุ่ม ↻ ด้านบนเพื่อดึงเอกสารล่าสุด"
      },
      {
        ico: "✅",
        title: "ระบบเช็คสถิตินักเรียน & ครูเวรประจำวัน",
        body: "ครูประจำชั้นกดเช็คชื่อ มา/ขาด/ลา/ป่วย รายวัน (เปิดให้เช็ค จ.–ศ. เวลา 06.00–16.30 น.) พร้อมกราฟสรุปอัตโนมัติ • บันทึกรายงานครูเวรประจำวันและสั่งปริ้นรายงาน A4 รายวัน/รายเดือน/รายภาคเรียน/รายปีการศึกษาได้"
      },
      {
        ico: "📝",
        title: "ระบบการลา & ขอออกนอกโรงเรียน (5 แบบฟอร์มราชการ)",
        body: "เลือกแบบฟอร์มราชการทั้ง 5 แบบ (ขอออกนอกโรงเรียน, ใบลาป่วย/กิจ/คลอด, ไปราชการ, ชี้แจงไม่ลงเวลาเข้า/กลับ) • กรอกข้อมูลแล้วกดดูตัวอย่าง PDF ขนาด A4 (ฟอนต์ TH SarabunIT๙ 16pt มาตรฐาน) และส่งเข้า LINE หรือบันทึกไฟล์ได้ทันที"
      },
      {
        ico: "📊",
        title: "บันทึกคะแนนนักเรียน (50+50)",
        body: "เลือกปีการศึกษาและชั้นเรียน • คะแนนเทอม 1 ถูกล็อกป้องกันการแก้พลาด (แอดมินปลดล็อกได้) • กรอกคะแนนเทอม 2 ได้ทันที ระบบคำนวณคะแนนรวม 100 คะแนน เกรด 4–0 ลำดับที่ และออกใบรายงานผลรายบุคคล A4 อัตโนมัติ"
      },
      {
        ico: "🧭",
        title: "นิเทศภายใน & e-Budget (เข้าใช้อัตโนมัติ)",
        body: "ทั้งสองระบบเชื่อมบัญชีกับ BPP Connect อัตโนมัติ ไม่ต้องกรอกรหัสผ่านซ้ำ • สิทธิ์การใช้งาน (ผอ. / หัวหน้าการเงิน / แอดมิน / ครู) ถูกตั้งให้อัตโนมัติตามบัญชีที่ล็อกอินอยู่"
      },
      {
        ico: "🏫",
        title: "ธุรการชั้นเรียน & ธุรการโรงเรียน",
        body: "รวมงานธุรการประจำชั้น (เยี่ยมบ้าน, กสศ., สุขภาพ, เงินเรียนฟรี 15 ปี, พฤติกรรม, ออมทรัพย์, เวรทำความสะอาด) และงานธุรการโรงเรียน (ออกเลขคำสั่ง, เวรยาม, ปพ.7, ครุภัณฑ์, ย้ายนักเรียน, สมุดผู้มาติดต่อ) พร้อมออกเอกสาร PDF ราชการ"
      },
      {
        ico: "📱",
        title: "วิธีติดตั้งแอปลงหน้าจอมือถือ (iPhone / Android)",
        body: "iPhone (Safari): แตะปุ่มแชร์ด้านล่าง (⬆️) → เลือก 'เพิ่มไปยังหน้าจอโฮม' → กด 'เพิ่ม' • Android: เปิดลิงก์ใน Chrome แล้วเลือก 'ติดตั้งแอป' หรือติดตั้งจากไฟล์ APK โรงเรียนบ้านป่าไผ่"
      }
    ];

    els.sheetBody.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <h3 style="margin:0">📖 คู่มือการใช้งาน BPP Connect</h3>
        <span class="section-sub">v${config.appVersion || "2.8.0"}</span>
      </div>
      <div class="manual-list">
        ${guides
          .map(
            (g, i) => `
            <details class="manual-item" ${i === 0 ? "open" : ""}>
              <summary><span class="manual-item-ico">${g.ico}</span><span>${g.title}</span><span class="acc-chev">›</span></summary>
              <p>${g.body}</p>
            </details>`
          )
          .join("")}
      </div>
      <button type="button" class="btn-primary" id="closeManualBtn" style="margin-top:14px">เข้าใจแล้ว</button>
    `;
    document.getElementById("closeManualBtn").onclick = closeSheet;
    els.sheetBackdrop.classList.add("open");
  }

  // --- Notification Balloon Popover & iPhone Home Screen Red Badge ---
  function getUnreadAnnouncements() {
    return state.announcements.filter((a) => !state.readNewsIds.has(a.id));
  }

  function syncNotificationBadges() {
    const unreadCount = getUnreadAnnouncements().length;
    if (els.bellBadge) {
      if (unreadCount > 0) {
        els.bellBadge.textContent = unreadCount > 9 ? "9+" : String(unreadCount);
        els.bellBadge.classList.remove("hidden");
      } else {
        els.bellBadge.classList.add("hidden");
      }
    }
    // Sync real red number badge on iPhone / Android Home Screen App Icon (iOS 16.4+)
    try {
      if (navigator.setAppBadge) {
        if (unreadCount > 0) navigator.setAppBadge(unreadCount).catch(() => {});
        else if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {});
      }
    } catch (_) {}
  }

  function renderNotifBalloon() {
    if (!els.balloonList) return;
    if (state.announcements.length === 0) {
      els.balloonList.innerHTML = `<div style="text-align:center;padding:22px 10px;font-size:12.5px;color:var(--ios-secondary)">ไม่มีการแจ้งเตือนใหม่</div>`;
      return;
    }
    els.balloonList.innerHTML = state.announcements
      .slice(0, 8)
      .map((a) => {
        const isUnread = !state.readNewsIds.has(a.id);
        return `
          <button type="button" class="balloon-item ${isUnread ? "unread" : ""}" data-balloon-id="${a.id}">
            ${isUnread ? '<span class="balloon-unread-dot"></span>' : '<span style="width:8px;flex-shrink:0"></span>'}
            <div class="balloon-item-body">
              <strong>${a.urgent ? "🚨 " : ""}${a.title}</strong>
              <span>${formatNewsDate(a.date)} • ${a.body}</span>
            </div>
          </button>`;
      })
      .join("");
  }

  function toggleNotifBalloon(forceClose = false) {
    state.balloonOpen = forceClose ? false : !state.balloonOpen;
    if (state.balloonOpen) {
      renderNotifBalloon();
      els.notifBalloon.classList.remove("hidden");
    } else {
      els.notifBalloon.classList.add("hidden");
    }
  }

  function markAllAnnouncementsRead() {
    haptic();
    playSound("success");
    state.announcements.forEach((a) => state.readNewsIds.add(a.id));
    try { localStorage.setItem(STORAGE_READ_NEWS, JSON.stringify([...state.readNewsIds])); } catch (_) {}
    syncNotificationBadges();
    renderNotifBalloon();
    notifyIsland("อ่านการแจ้งเตือนทั้งหมดแล้ว");
    setTimeout(() => toggleNotifBalloon(true), 220);
  }

  function render() {
    if (config.schoolName === "BPP Connect") {
      els.schoolName.innerHTML = '<span class="wm-navy">BPP</span><span class="wm-sky">Connect</span><span class="wm-sparkle" aria-hidden="true">✦</span>';
    } else {
      els.schoolName.textContent = config.schoolName;
    }
    els.schoolSubtitle.textContent = config.schoolSubtitle;
    if (config.logoUrl && els.schoolLogo) els.schoolLogo.src = config.logoUrl;

    const u = state.currentUser;
    els.userChipLabel.textContent = u ? u.shortName : "เข้าสู่ระบบ";
    els.userChipBtn.classList.toggle("director", u && canAccessExecutive(u.role));
    els.searchClear.style.display = state.query ? "block" : "none";
    if (els.searchBarWrap) {
      const showSearch = state.tab === "home" || state.tab === "favorites";
      els.searchBarWrap.classList.toggle("hidden", !showSearch);
    }
    syncNotificationBadges();
    if (state.balloonOpen) renderNotifBalloon();

    els.tabItems.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.tab);
    });

    renderSkyHero();

    if (state.tab === "home") renderHome();
    else if (state.tab === "favorites") renderFavorites();
    else if (state.tab === "announcements") renderAnnouncements();
    else renderSettings();
  }

  els.main.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) { toggleFavorite(favBtn.dataset.fav, e); return; }

    const divBtn = e.target.closest("[data-div]");
    if (divBtn) {
      haptic();
      playSound("tap");
      const nextDiv = divBtn.dataset.div;
      state.division = (nextDiv !== "all" && state.division === nextDiv) ? "all" : nextDiv;
      render();
      return;
    }

    const openEl = e.target.closest("[data-open]");
    if (openEl) {
      if (state.jiggleMode) {
        toggleFavorite(openEl.dataset.open, e);
        playSound("tap");
        return;
      }
      const sys = state.systems.find((s) => s.id === openEl.dataset.open);
      if (sys) { playSound("tap"); openSystem(sys); }
      return;
    }

    if (e.target.id === "toggleJiggleBtn") {
      haptic();
      playSound("tap");
      state.jiggleMode = !state.jiggleMode;
      if (state.jiggleMode) notifyIsland("แตะไอคอนเพื่อปักหมุด / ถอดหมุดใช้บ่อย");
      render();
      return;
    }

    const staffBtn = e.target.closest("[data-staff-id]");
    if (staffBtn) { openStaffSheet(staffBtn.dataset.staffId); return; }

    if (e.target.id === "jumpCalBtn") {
      haptic();
      playSound("tap");
      const anchor = document.getElementById("calAnchor");
      if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (e.target.id === "jumpUrgentBtn") {
      haptic();
      playSound("tap");
      state.tab = "announcements";
      state.newsSubTab = "school";
      render();
      return;
    }

    if (e.target.id === "soundToggle") {
      haptic();
      state.soundEnabled = !state.soundEnabled;
      try { localStorage.setItem(STORAGE_SOUND, state.soundEnabled ? "on" : "off"); } catch (_) {}
      if (state.soundEnabled) playSound("success");
      notifyIsland(state.soundEnabled ? "เปิดเสียงเอฟเฟคแล้ว" : "ปิดเสียงเอฟเฟคแล้ว");
      render();
      return;
    }

    if (e.target.id === "darkModeToggle") {
      haptic();
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      notifyIsland(state.theme === "dark" ? "เปิดโหมดมืดแล้ว" : "เปิดโหมดสว่างแล้ว");
      render();
      return;
    }

    const accentBtn = e.target.closest("[data-accent]");
    if (accentBtn) {
      haptic();
      state.accent = accentBtn.dataset.accent;
      applyTheme();
      notifyIsland("เปลี่ยนสีหลักของแอปแล้ว");
      render();
      return;
    }

    if (e.target.id === "calPrevBtn") {
      haptic();
      state.calMonth -= 1;
      if (state.calMonth < 0) { state.calMonth = 11; state.calYear -= 1; }
      render();
      return;
    }
    if (e.target.id === "calNextBtn") {
      haptic();
      state.calMonth += 1;
      if (state.calMonth > 11) { state.calMonth = 0; state.calYear += 1; }
      render();
      return;
    }
    if (e.target.id === "calAddBtn") { openCalendarEventSheet(null); return; }
    const calDayBtn = e.target.closest("[data-cal-day]");
    if (calDayBtn) {
      haptic();
      state.calSelectedDate = calDayBtn.dataset.calDay;
      render();
      return;
    }
    const calEvtBtn = e.target.closest("[data-cal-evt]");
    if (calEvtBtn) { openCalendarEventDetail(calEvtBtn.dataset.calEvt); return; }

    if (e.target.id === "editSelfProfileBtn") { openSelfProfileSheet(); return; }
    if (e.target.id === "adminAddUserBtn") { openAdminUserSheet(null); return; }
    if (e.target.id === "adminAddStuBtn" && isAdminUser(state.currentUser)) { openAdminStudentFormSheet(null); return; }
    if (e.target.id === "adminManageStuBtn" && isAdminUser(state.currentUser)) { openAdminStudentListSheet(); return; }
    if (e.target.id === "adminResetStuBtn" && isAdminUser(state.currentUser)) {
      if (window.BPP_STUDENTS_HELPER) {
        window.BPP_STUDENTS_HELPER.resetStudents();
        notifyIsland("รีเซ็ตรายชื่อนักเรียนกลับค่าตั้งต้นแล้ว");
        render();
      }
      return;
    }

    const admUsrEdit = e.target.closest("[data-adm-usr-edit]");
    if (admUsrEdit && isAdminUser(state.currentUser)) {
      const target = state.users.find((x) => x.id === admUsrEdit.dataset.admUsrEdit);
      if (target) openAdminUserSheet(target);
      return;
    }
    const admUsrDel = e.target.closest("[data-adm-usr-del]");
    if (admUsrDel && isAdminUser(state.currentUser)) {
      const id = admUsrDel.dataset.admUsrDel;
      if (id === "thanakarin") return;
      state.users = state.users.filter((x) => x.id !== id);
      try { localStorage.setItem(STORAGE_USERS, JSON.stringify(state.users)); } catch (_) {}
      postToBackend({ action: "delete_user", id });
      notifyIsland("ลบผู้ใช้งานแล้ว");
      render();
      return;
    }

    if (e.target.id === "enablePushBtn") { enablePushNotifications(); return; }
    if (e.target.id === "openBroadcastBtn") { openBroadcastNewsSheet(); return; }
    if (e.target.id === "refreshNewsBtn") { loadLiveNews(true); notifyIsland("กำลังดึงข่าวล่าสุด..."); return; }

    const newsTabBtn = e.target.closest("[data-newstab]");
    if (newsTabBtn) {
      haptic();
      state.newsSubTab = newsTabBtn.dataset.newstab;
      render();
      return;
    }

    const newsEditBtn = e.target.closest("[data-news-edit]");
    if (newsEditBtn) {
      const target = state.announcements.find((a) => a.id === newsEditBtn.dataset.newsEdit);
      if (target && canManageNews(state.currentUser, target)) openBroadcastNewsSheet(target);
      return;
    }

    const newsDelBtn = e.target.closest("[data-news-del]");
    if (newsDelBtn) {
      deleteNewsItem(newsDelBtn.dataset.newsDel);
      return;
    }

    const imgPreview = e.target.closest("[data-img-preview]");
    if (imgPreview) {
      const target = state.announcements.find((a) => a.id === imgPreview.dataset.imgPreview);
      if (target && target.image) openImagePreviewSheet(target.image, target.title);
      return;
    }

    const obecCard = e.target.closest("[data-obec-idx]");
    if (obecCard) {
      openObecReaderSheet(Number(obecCard.dataset.obecIdx));
      return;
    }

    if (e.target.id === "checkUpdateBtn") { checkForAppUpdate(); return; }
    if (e.target.id === "adminAddSysBtn") { openAdminSystemSheet(null); return; }

    const editBtn = e.target.closest("[data-adm-edit]");
    if (editBtn && isAdminUser(state.currentUser)) {
      const target = state.systems.find((s) => s.id === editBtn.dataset.admEdit);
      if (target) openAdminSystemSheet(target);
      return;
    }

    const delBtn = e.target.closest("[data-adm-del]");
    if (delBtn && isAdminUser(state.currentUser)) {
      state.systems = state.systems.filter((s) => s.id !== delBtn.dataset.admDel);
      localStorage.setItem(STORAGE_OVERRIDE, JSON.stringify(state.systems));
      notifyIsland("ลบระบบงานแล้ว");
      render();
      return;
    }

    if (e.target.id === "saveRemoteUrlBtn" && isAdminUser(state.currentUser)) {
      const input = document.getElementById("remoteUrlInput");
      const newsIn = document.getElementById("newsApiInput");
      const osIn = document.getElementById("oneSignalInput");
      state.remoteConfigUrl = input ? input.value.trim() : "";
      state.newsBackendUrl = newsIn ? newsIn.value.trim() : "";
      state.oneSignalAppId = osIn ? osIn.value.trim() : "";
      localStorage.setItem(STORAGE_REMOTE, state.remoteConfigUrl);
      localStorage.setItem(STORAGE_NEWS_API, state.newsBackendUrl);
      localStorage.setItem(STORAGE_ONESIGNAL, state.oneSignalAppId);
      initOneSignal();
      if (state.newsBackendUrl) loadLiveNews(true);
      if (state.remoteConfigUrl) syncRemoteConfig(false);
      else notifyIsland("บันทึกการเชื่อมต่อคลาวด์แล้ว");
      return;
    }

    if (e.target.id === "exportConfigBtn" && isAdminUser(state.currentUser)) {
      exportConfigForGithub();
      return;
    }

    if (e.target.id === "exportFullBackupBtn" && isAdminUser(state.currentUser)) {
      haptic();
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.startsWith("bpp_") || k.startsWith("banpaphai_"))) {
          data[k] = localStorage.getItem(k);
        }
      }
      const payload = {
        app: "BPP Connect",
        version: config.appVersion || "2.9.0",
        exportedAt: new Date().toISOString(),
        exportedBy: state.currentUser.name,
        keysCount: Object.keys(data).length,
        data
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `BPP-Connect-Backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      notifyIsland(`สำรองข้อมูล ${payload.keysCount} รายการเรียบร้อยแล้ว`);
      return;
    }

    if (e.target.id === "exportSummaryCsvBtn" && isAdminUser(state.currentUser)) {
      haptic();
      const stuList = (window.BPP_STUDENTS_HELPER && window.BPP_STUDENTS_HELPER.loadStudents()) || [];
      const rows = [["รหัสนักเรียน", "ชั้น", "คำนำหน้า", "ชื่อ", "นามสกุล", "เพศ"]];
      stuList.forEach((s) => rows.push([s.code || "", s.grade || "", s.prefix || "", s.firstName || "", s.lastName || "", s.gender || ""]));
      const csv = "\uFEFF" + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `BPP-Students-Backup-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      notifyIsland(`ส่งออกไฟล์ Excel (.csv) ${stuList.length} คนแล้ว`);
      return;
    }

    const radialCatBtn = e.target.closest("[data-radial-cat]");
    if (radialCatBtn) {
      haptic();
      playSound("tap");
      state.radialCat = radialCatBtn.dataset.radialCat;
      render();
      return;
    }
    if (e.target.id === "toggleMenuViewBtn") {
      haptic();
      const cur = state.menuView || localStorage.getItem("bpp_connect_menu_view_v1") || "radial";
      state.menuView = cur === "radial" ? "grid" : "radial";
      try { localStorage.setItem("bpp_connect_menu_view_v1", state.menuView); } catch (_) {}
      render();
      return;
    }
    if (e.target.id === "openUserManualBtn") {
      openUserManualSheet();
      return;
    }
    if (e.target.closest("#calExpandBtn") || e.target.id === "calExpandBtn2") {
      haptic();
      state.calExpanded = true;
      const anchor = document.getElementById("calAnchor");
      if (anchor) anchor.innerHTML = renderCalendarWidget();
      return;
    }
    if (e.target.id === "calCollapseBtn") {
      haptic();
      state.calExpanded = false;
      const anchor = document.getElementById("calAnchor");
      if (anchor) anchor.innerHTML = renderCalendarWidget();
      return;
    }
    if (e.target.id === "toggleFbFeedBtn") {
      haptic();
      state.fbFeedOpen = !state.fbFeedOpen;
      render();
      return;
    }
    if (e.target.id === "logoutBtn") {
      haptic();
      state.currentUser = null;
      state.tab = "home";
      try { localStorage.removeItem(STORAGE_USER); } catch (_) {}
      syncOneSignalUser(null);
      notifyAndroidBridgeUser(null);
      notifyIsland("ออกจากระบบแล้ว");
      showLoginScreen();
      return;
    }
  });

  // Long-press any icon card for 450ms to enter iOS Jiggle Mode
  let longPressTimer = null;
  els.main.addEventListener("pointerdown", (e) => {
    const card = e.target.closest(".grid-card");
    if (!card || state.jiggleMode) return;
    clearTimeout(longPressTimer);
    longPressTimer = setTimeout(() => {
      haptic();
      playSound("tap");
      state.jiggleMode = true;
      notifyIsland("โหมดจัดหมุด: แตะไอคอนเพื่อปักหมุด/ถอดหมุด");
      render();
    }, 450);
  });
  ["pointerup", "pointercancel", "pointermove"].forEach((evt) => {
    els.main.addEventListener(evt, () => clearTimeout(longPressTimer));
  });

  els.userChipBtn.addEventListener("click", () => {
    haptic();
    state.tab = "settings";
    render();
  });

  els.bellBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    haptic();
    playSound("tap");
    toggleNotifBalloon();
  });

  if (els.markAllReadBtn) {
    els.markAllReadBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      markAllAnnouncementsRead();
    });
  }

  if (els.balloonList) {
    els.balloonList.addEventListener("click", (e) => {
      const item = e.target.closest("[data-balloon-id]");
      if (!item) return;
      haptic();
      playSound("tap");
      state.readNewsIds.add(item.dataset.balloonId);
      try { localStorage.setItem(STORAGE_READ_NEWS, JSON.stringify([...state.readNewsIds])); } catch (_) {}
      toggleNotifBalloon(true);
      state.tab = "announcements";
      state.newsSubTab = "school";
      render();
    });
  }

  document.addEventListener("click", (e) => {
    if (state.balloonOpen && !e.target.closest("#notifBalloon") && !e.target.closest("#bellBtn")) {
      toggleNotifBalloon(true);
    }
  });

  els.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    if (state.tab !== "home" && state.tab !== "favorites") state.tab = "home";
    render();
  });

  els.searchClear.addEventListener("click", () => {
    state.query = "";
    els.searchInput.value = "";
    render();
  });

  els.tabItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      haptic();
      state.tab = btn.dataset.tab;
      render();
    });
  });

  if (els.homeHeroSection) {
    els.homeHeroSection.addEventListener("click", (e) => {
      if (e.target.closest("#heroStatusPill")) {
        haptic();
        playSound("tap");
        state.tab = "announcements";
        state.newsSubTab = "school";
        render();
        return;
      }
      if (e.target.closest("#heroMascotWrap")) {
        haptic();
        playSound("tap");
        notifyIsland("BPP Connect พร้อมช่วยดูแลงานโรงเรียนค่ะ ♡");
      }
    });
  }

  if (els.mascotDockBtn) {
    els.mascotDockBtn.addEventListener("click", () => {
      haptic();
      playSound("tap");
      els.mascotDockBtn.classList.remove("mascot-bouncing");
      void els.mascotDockBtn.offsetWidth;
      els.mascotDockBtn.classList.add("mascot-bouncing");
      state.tab = "home";
      state.division = "all";
      if (state.query) {
        state.query = "";
        els.searchInput.value = "";
      }
      render();
      if (els.appScroll) els.appScroll.scrollTo({ top: 0, behavior: "smooth" });
      notifyIsland("กลับสู่หน้าหลัก BPP Connect ♡");
    });
  }

  // กู้คืนข้อมูลจากไฟล์สำรอง (.json) สำหรับแอดมิน
  document.addEventListener("change", (e) => {
    if (!e.target || e.target.id !== "importFullBackupInput") return;
    if (!isAdminUser(state.currentUser)) return;
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (!parsed || !parsed.data || typeof parsed.data !== "object") throw new Error("รูปแบบไฟล์สำรองไม่ถูกต้อง");
        const entries = Object.entries(parsed.data).filter(([k]) => k.startsWith("bpp_") || k.startsWith("banpaphai_"));
        if (!confirm(`ยืนยันกู้คืนข้อมูล ${entries.length} รายการ (สำรองเมื่อ ${parsed.exportedAt || "-"})?`)) return;
        entries.forEach(([k, v]) => {
          if (typeof v === "string") localStorage.setItem(k, v);
        });
        notifyIsland(`กู้คืนข้อมูล ${entries.length} รายการเรียบร้อยแล้ว กำลังรีโหลด...`);
        setTimeout(() => location.reload(), 900);
      } catch (err) {
        notifyIsland("กู้คืนไม่สำเร็จ: " + err.message);
      }
    };
    reader.readAsText(file, "UTF-8");
  });

  // Use unified OneSignalSDKWorker.js (registered by OneSignal.init) to avoid SW scope collision
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.ready.then((reg) => { state.swReg = reg; }).catch(() => {});
  }

  // อุ่นแคชระบบเอกสารธุรการเบื้องหลังทันทีเมื่อเปิดแอป เพื่อให้กดเข้าหน้าเอกสารแล้วโหลดทันที 0ms
  function prefetchDocsCache() {
    const apiUrl = (localStorage.getItem("bpp_docs_api_url") || (config && config.docsApiUrl) || "").trim();
    if (!apiUrl) return;
    try {
      const raw = localStorage.getItem("bpp_docs_cache_v1");
      if (raw) {
        const cached = JSON.parse(raw);
        if (cached && cached.updatedAt && (Date.now() - cached.updatedAt) < 120000) return;
      }
    } catch (_) {}
    fetch(`${apiUrl}?action=listDocs`, { cache: "no-store" })
      .then((r) => r.json())
      .then((json) => {
        if (json && json.ok && Array.isArray(json.docs)) {
          localStorage.setItem("bpp_docs_cache_v1", JSON.stringify({
            updatedAt: Date.now(),
            categories: json.categories || [],
            docs: json.docs
          }));
        }
      })
      .catch(() => {});
  }

  initOneSignal();
  state.staffGps = loadStaffGpsMap();
  syncRemoteConfig(true);
  loadLiveNews(false);
  setTimeout(prefetchDocsCache, 800);
  setTimeout(() => { syncStaffGpsPresence(false); startRealtimeStaffGps(); }, 1800);
  playSplashThenLogin();
})();
