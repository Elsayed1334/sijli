/* سجلّي — app logic (part 1: setup, helpers, auth, data) */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged, updateProfile, sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc,
  updateDoc, deleteDoc, query, where, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig, isConfigured } from "./firebase-config.js";
import { STANDARDS, FRAMEWORKS, JOURNAL_TEMPLATES, WEEKLY_QUESTIONS, SYNONYMS } from "./templates.js?v=20261216v";
import { T, getLang, setLang, toggleLang, applyDom, initLang, isEn } from "./i18n.js?v=20261216v";

export const CATEGORIES = [
  "ضريبة القيمة المضافة", "الزكاة والضريبة", "الرواتب والمستحقات",
  "المخزون والجرد", "العملاء والتحصيل", "الموردون والمشتريات",
  "القيود والتسويات", "الإقفال الشهري", "التقارير المالية",
  "الأصول الثابتة", "البرامج المحاسبية", "العقود والإيجارات", "أخرى"
];

const $ = (id) => document.getElementById(id);
const S = {
  user: null, profile: null, entries: [], team: null, members: [], teamRole: null,
  filters: { q: "", cat: "", status: "", tag: "", sort: "new" },
  authMode: "login", ready: false
};

let app = null, auth = null, db = null;

/* ---------------- helpers ---------------- */
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
export function normalize(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, "")
    .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
    .replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647")
    .replace(/[\u0624\u0626]/g, "\u0648")
    .replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
}
function tokens(s) { return normalize(s).split(" ").filter((t) => t.length > 1); }
function parseTags(v) {
  return String(v || "").split(/[,،;\n]/).map((t) => t.trim().replace(/^#/, ""))
    .filter(Boolean).slice(0, 8);
}
function fmtDate(ms) {
  if (!ms) return "";
  try {
    const loc = (typeof getLang === "function" && getLang() === "en") ? "en-GB" : "ar-EG-u-nu-latn";
    return new Intl.DateTimeFormat(loc, { day: "numeric", month: "long", year: "numeric" }).format(new Date(ms));
  } catch (e) { return new Date(ms).toLocaleDateString(); }
}
function fmtShort(ms) {
  if (!ms) return "";
  try {
    const loc = (typeof getLang === "function" && getLang() === "en") ? "en-GB" : "ar-EG-u-nu-latn";
    return new Intl.DateTimeFormat(loc, { day: "numeric", month: "short" }).format(new Date(ms));
  } catch (e) { return new Date(ms).toLocaleDateString(); }
}
function toast(msg, isErr) {
  const t = $("toast");
  t.textContent = msg;
  t.className = "toast" + (isErr ? " err" : "");
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.hidden = true; }, 3200);
}
function errMsg(e) {
  const c = (e && e.code) || "";
  const map = {
    "auth/invalid-email": "البريد الإلكتروني مش صحيح.",
    "auth/user-not-found": "مفيش حساب بالبريد ده.",
    "auth/wrong-password": "كلمة المرور غلط.",
    "auth/invalid-credential": "البريد أو كلمة المرور غلط.",
    "auth/email-already-in-use": "البريد ده مستخدم بالفعل، جرّب تدخل.",
    "auth/weak-password": "كلمة المرور لازم ٦ أحرف على الأقل.",
    "auth/too-many-requests": "محاولات كتير، استنى شوية وجرّب تاني.",
    "auth/network-request-failed": "مشكلة في الشبكة، جرّب تاني.",
    "permission-denied": "مفيش صلاحية للعملية دي.",
    "unavailable": "مش قادر أوصل للسيرفر، جرّب تاني."
  };
  return map[c] || (e && e.message ? e.message : "حصل خطأ غير متوقع.");
}
function hl(text, q) {
  const safe = esc(text);
  const words = tokens(q);
  if (!words.length) return safe;
  let out = safe;
  for (const w of words) {
    const re = new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    out = out.replace(re, "<mark>$1</mark>");
  }
  return out;
}
function show(view) {
  ["view-landing", "view-auth", "view-app"].forEach((id) => { $(id).hidden = id !== view; });
}
function pane(name) {
  ["home", "entries", "kb", "templates", "analytics", "team"].forEach((p) => {
    const el = $("pane-" + p);
    if (el) el.hidden = p !== name;
  });
  document.querySelectorAll(".pill").forEach((b) => b.classList.toggle("is-active", b.dataset.pane === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------------- firebase boot ---------------- */
function boot() {
  if (!isConfigured) {
    show("view-landing");
    const box = document.createElement("div");
    box.className = "wrap";
    box.innerHTML = '<div class="auth-error" style="margin:20px 0">إعداد Firebase ناقص (firebase-config.js). الموقع مش هيقدر يحفظ بيانات.</div>';
    document.querySelector("main").prepend(box);
    return;
  }
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      S.user = user;
      await afterSignIn();
    } else {
      S.user = null; S.profile = null; S.entries = []; S.team = null; S.members = []; S.teamRole = null;
      $("navPills").hidden = true; $("userChip").hidden = true;
      $("btnNewEntryTop").hidden = true; $("btnShowAuth").hidden = false;
      show("view-landing");
    }
    S.ready = true;
  });
}

async function afterSignIn() {
  $("navPills").hidden = false;
  $("userChip").hidden = false;
  $("btnNewEntryTop").hidden = false;
  $("btnShowAuth").hidden = true;
  const name = S.user.displayName || (S.user.email || "").split("@")[0] || "محاسب";
  $("userName").textContent = name;
  $("avatar").textContent = name.trim().charAt(0).toUpperCase();
  show("view-app");
  pane("home");
  await loadProfile();
  await handleInvite();
  await loadTeam();
  await loadEntries();
  await backfillTeamEntries();
  renderAll();
}

async function loadProfile() {
  const ref = doc(db, "users", S.user.uid);
  const snap = await getDoc(ref);
  const name = S.user.displayName || (S.user.email || "").split("@")[0];
  if (snap.exists()) {
    S.profile = { id: snap.id, ...snap.data() };
    if (!S.profile.name && name) {
      S.profile.name = name;
      await updateDoc(ref, { name });
    }
  } else {
    S.profile = { id: S.user.uid, name, email: S.user.email, createdAt: Date.now(), teamId: null, teamRole: null };
    await setDoc(ref, { name, email: S.user.email, createdAt: serverTimestamp(), teamId: null, teamRole: null });
  }
  $("userName").textContent = S.profile.name || name;
  $("avatar").textContent = (S.profile.name || name).trim().charAt(0).toUpperCase();
}

async function handleInvite() {
  const code = new URLSearchParams(location.search).get("invite");
  if (!code) return;
  try {
    const inv = await getDoc(doc(db, "invites", code));
    if (!inv.exists()) { toast("رابط الدعوة مش صالح.", true); return; }
    const data = inv.data();
    if (S.profile.teamId === data.teamId) return;
    await setDoc(doc(db, "teams", data.teamId, "members", S.user.uid), {
      name: S.profile.name || S.user.email, email: S.user.email,
      role: data.role || "viewer", joinedAt: serverTimestamp(), inviteCode: code
    });
    await updateDoc(doc(db, "users", S.user.uid), { teamId: data.teamId, teamRole: data.role || "viewer" });
    S.profile.teamId = data.teamId; S.profile.teamRole = data.role || "viewer";
    toast("اتضميت للفريق: " + (data.role === "editor" ? "صلاحية تحرير" : "صلاحية قراءة"));
    history.replaceState(null, "", location.pathname);
  } catch (e) { toast(errMsg(e), true); }
}

async function loadTeam() {
  S.team = null; S.members = []; S.teamRole = null;
  if (!S.profile || !S.profile.teamId) return;
  try {
    const t = await getDoc(doc(db, "teams", S.profile.teamId));
    if (t.exists()) S.team = { id: t.id, ...t.data() };
    const ms = await getDocs(collection(db, "teams", S.profile.teamId, "members"));
    S.members = ms.docs.map((d) => ({ id: d.id, ...d.data() }));
    const mine = S.members.find((m) => m.id === S.user.uid);
    S.teamRole = (mine && mine.role) || (S.team && S.team.owner === S.user.uid ? "owner" : "viewer");
  } catch (e) { /* rules may hide it */ }
}


async function backfillTeamEntries() {
  if (!S.team || !S.user) return;
  const isOwner = S.team.owner === S.user.uid || S.teamRole === "owner";
  if (!isOwner) return;
  const mine = S.entries.filter((e) => e.isMine && !e.teamId);
  if (!mine.length) return;
  try {
    await Promise.all(mine.map((e) => updateDoc(doc(db, "entries", e.id), { teamId: S.team.id })));
    await loadEntries();
  } catch (e) { /* backfill best-effort */ }
}

async function loadEntries() {
  const out = new Map();
  try {
    const q1 = query(collection(db, "entries"), where("owner", "==", S.user.uid));
    const s1 = await getDocs(q1);
    s1.forEach((d) => out.set(d.id, { id: d.id, ...d.data() }));
  } catch (e) { toast(errMsg(e), true); }
  if (S.profile && S.profile.teamId) {
    try {
      const q2 = query(collection(db, "entries"), where("teamId", "==", S.profile.teamId));
      const s2 = await getDocs(q2);
      s2.forEach((d) => out.set(d.id, { id: d.id, ...d.data() }));
    } catch (e) { /* ignore */ }
  }
  S.entries = Array.from(out.values()).map((e) => ({
    ...e,
    createdAt: e.createdAt && e.createdAt.toMillis ? e.createdAt.toMillis() : (e.createdAt || 0),
    updatedAt: e.updatedAt && e.updatedAt.toMillis ? e.updatedAt.toMillis() : (e.updatedAt || 0),
    tags: Array.isArray(e.tags) ? e.tags : [],
    isMine: e.owner === S.user.uid
  })).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

function canEdit(entry) {
  if (!entry) return false;
  if (entry.owner === S.user.uid) return true;
  return S.teamRole === "editor" || S.teamRole === "owner";
}
/* سجلّي — app logic (part 2: rendering) */

function filtered() {
  const f = S.filters;
  const phrase = normalize(f.q);
  const words = phrase.split(" ").filter((w) => w.length > 1);
  let list = S.entries.slice();
  if (f.cat) list = list.filter((e) => e.category === f.cat);
  if (f.status) list = list.filter((e) => (e.status || "open") === f.status);
  if (f.tag) list = list.filter((e) => e.tags.some((t) => normalize(t) === normalize(f.tag)));
  if (words.length) {
    const scored = list.map((e) => ({ e, s: scoreEntry(e, phrase, words) })).filter((x) => x.s > 0);
    scored.sort((a, b) => b.s - a.s);
    list = scored.map((x) => x.e);
    S.searchActive = true;
  } else {
    S.searchActive = false;
  }
  if (f.sort === "old") list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  else if (!words.length) list.sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
  return list;
}

/* بحث ذكي: وزن لكل حقل + مرادفات عربي/إنجليزي + عبارة كاملة */
function synsFor(w) {
  const out = [];
  Object.keys(SYNONYMS).forEach((k) => {
    const group = [k].concat(SYNONYMS[k]).map(normalize);
    if (group.includes(w)) group.forEach((g) => out.push(...g.split(" ")));
  });
  return out.filter((x) => x && x.length > 1 && x !== w);
}

function scoreEntry(e, phrase, words) {
  const F = {
    title: normalize(e.title),
    tags: normalize((e.tags || []).join(" ")),
    cat: normalize(e.category),
    std: normalize([e.standardCode, e.standardRef].join(" ")),
    problem: normalize(e.problem),
    solution: normalize(e.solution)
  };
  const hay = [F.title, F.tags, F.cat, F.std, F.problem, F.solution].join(" ");
  let score = 0;
  if (phrase && F.title.includes(phrase)) score += 14;
  if (phrase && F.problem.includes(phrase)) score += 5;
  if (phrase && F.solution.includes(phrase)) score += 4;
  let direct = 0;
  words.forEach((w) => {
    let hit = false;
    if (F.title.includes(w)) { score += 6; hit = true; }
    if (F.tags.includes(w)) { score += 4; hit = true; }
    if (F.std.includes(w)) { score += 3; hit = true; }
    if (F.cat.includes(w)) { score += 2.5; hit = true; }
    if (F.problem.includes(w)) { score += 1.6; hit = true; }
    if (F.solution.includes(w)) { score += 1.3; hit = true; }
    if (hit) direct++;
  });
  const allDirect = direct === words.length;
  if (!allDirect) {
    const allSyn = words.every((w) => hay.includes(w) || synsFor(w).some((x) => hay.includes(x)));
    if (!allSyn) return 0;
    words.forEach((w) => {
      if (hay.includes(w)) return;
      synsFor(w).forEach((x) => {
        if (F.title.includes(x) || F.tags.includes(x)) score += 2.2;
        else if (hay.includes(x)) score += 1;
      });
    });
    if (score <= 0) return 0;
  }
  if (e.status === "solved") score += 0.4;
  return score;
}

function entryCard(e) {
  const q = S.filters.q;
  const status = e.status || "open";
  const snippet = e.problem || e.solution || "";
  const tags = (e.tags || []).slice(0, 4).map((t) => `<span class="chip tag">#${esc(t)}</span>`).join("");
  const overdue = e.followUpAt && status !== "solved" && e.followUpAt <= Date.now() + 86400000;
  return `<article class="entry" data-id="${e.id}">
    <div class="entry-top">
      <h3>${hl(e.title || "بدون عنوان", q)}</h3>
      ${e.isPublic ? '<span class="badge-pub" title="منشورة كصفحة عامة">🌐</span>' : ""}
      <span class="status-pill ${status}">${status === "solved" ? "اتحلت" : "معلقة"}</span>
    </div>
    <p class="entry-snip">${hl(snippet.slice(0, 220), q)}</p>
    <div class="entry-meta">
      <span class="chip cat">${esc(e.category || "أخرى")}</span>
      ${e.standardCode ? `<span class="chip std">${esc(e.standardCode)}</span>` : ""}
      ${tags}
      <span class="spacer"></span>
      ${overdue ? `<span class="att-badge due">⏰ متابعة</span>` : ""}
      ${e.attachmentCount ? `<span class="att-badge">📎 ${e.attachmentCount}</span>` : ""}
      ${!e.isMine ? `<span class="att-badge">· ${esc(e.ownerName || "زميل")}</span>` : ""}
      <span class="att-badge">${fmtShort(e.createdAt)}</span>
    </div>
  </article>`;
}

function renderEntries() {
  const list = filtered();
  const box = $("entriesList");
  $("entriesCount").textContent = isEn()
    ? (list.length
        ? `${list.length} case${list.length === 1 ? "" : "s"}${S.filters.q ? ` matching “${S.filters.q}”` : ""} out of ${S.entries.length}`
        : `No results — you have ${S.entries.length} saved case${S.entries.length === 1 ? "" : "s"}`)
    : (list.length
        ? `${list.length} حالة${S.filters.q ? ` فيها «${S.filters.q}»` : ""} من إجمالي ${S.entries.length}`
        : `مفيش نتايج — عندك ${S.entries.length} حالة محفوظة`);
  if (!list.length) {
    box.innerHTML = `<div class="empty"><strong>مفيش حالات مطابقة</strong>جرّب كلمة تانية، أو شيل الفلاتر، أو سجّل الحالة من زرار «حالة جديدة».</div>`;
    return;
  }
  box.innerHTML = list.map(entryCard).join("");
  box.querySelectorAll(".entry").forEach((el) => {
    el.addEventListener("click", () => openEntry(el.dataset.id));
  });
}

function renderStats() {
  const total = S.entries.length;
  const solved = S.entries.filter((e) => e.status === "solved").length;
  const open = total - solved;
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const thisMonth = S.entries.filter((e) => (e.createdAt || 0) >= monthStart).length;
  $("statsRow").innerHTML = `
    <div class="stat"><div class="k">إجمالي الحالات</div><div class="v">${total}</div></div>
    <div class="stat solved"><div class="k">اتحلت</div><div class="v">${solved}</div></div>
    <div class="stat open"><div class="k">معلقة</div><div class="v">${open}</div></div>
    <div class="stat"><div class="k">الشهر ده</div><div class="v">${thisMonth}</div></div>`;
}

function renderRecent() {
  const list = S.entries.slice(0, 5);
  const box = $("recentList");
  if (!list.length) {
    box.innerHTML = `<div class="empty"><strong>لسه مفيش حالات</strong>ابدأ بأول مشكلة قابلتك النهاردة — العنوان والحل يكفوا.</div>`;
    return;
  }
  box.innerHTML = list.map(entryCard).join("");
  box.querySelectorAll(".entry").forEach((el) => el.addEventListener("click", () => openEntry(el.dataset.id)));
}

function renderHome() {
  const name = (S.profile && S.profile.name) || "محاسب";
  const h = new Date().getHours();
  const greet = h < 12 ? "صباح الخير" : h < 17 ? "نهارك سعيد" : "مساء الخير";
  $("greeting").textContent = isEn()
    ? `${h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"}, ${name}`
    : `${greet} يا ${name}`;
  const open = S.entries.filter((e) => (e.status || "open") === "open").length;
  $("greetingSub").textContent = isEn()
    ? (open ? `You have ${open} open case${open === 1 ? "" : "s"}. Log today's before you forget it.`
            : "All your cases are solved. Log what happens today.")
    : (open ? `عندك ${open} حالة معلقة. سجّل اللي حصل النهاردة قبل ما تنساه.`
            : "كل حالاتك محلولة — سجّل اللي بيحصل النهاردة.");
  renderStats();
  renderHomeExtras();
  renderRecent();
}

function renderKb() {
  const byCat = {};
  S.entries.forEach((e) => {
    const c = e.category || "أخرى";
    byCat[c] = byCat[c] || { total: 0, solved: 0 };
    byCat[c].total++;
    if (e.status === "solved") byCat[c].solved++;
  });
  const cats = Object.entries(byCat).sort((a, b) => b[1].total - a[1].total);
  const solved = S.entries.filter((e) => e.status === "solved").length;
  const rate = S.entries.length ? Math.round((solved / S.entries.length) * 100) : 0;
  const tagCount = {};
  S.entries.forEach((e) => (e.tags || []).forEach((t) => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  const topTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]);

  $("kbSummary").innerHTML = `
    <div class="kb-stat"><div class="k">حالات في القاعدة</div><div class="v">${S.entries.length}</div></div>
    <div class="kb-stat"><div class="k">نسبة الحل</div><div class="v">${rate}%</div></div>
    <div class="kb-stat"><div class="k">تصنيفات ووسوم</div><div class="v">${cats.length} / ${topTags.length}</div></div>`;

  $("kbCategories").innerHTML = cats.length
    ? cats.map(([c, v]) => `<div class="kb-cat" data-cat="${esc(c)}">
        <h4>${esc(c)}</h4>
        <div class="num">${v.total}<small>${isEn() ? `case${v.total === 1 ? "" : "s"} · ${v.solved} solved` : `حالة · ${v.solved} اتحلت`}</small></div>
        <div class="bar"><i style="width:${Math.round((v.solved / v.total) * 100)}%"></i></div>
      </div>`).join("")
    : `<div class="empty"><strong>مفيش تصنيفات بعد</strong>أول ما تسجّل حالات هتتجمع هنا.</div>`;
  $("kbCategories").querySelectorAll(".kb-cat").forEach((el) => {
    el.addEventListener("click", () => {
      S.filters.cat = el.dataset.cat;
      $("filterCategory").value = el.dataset.cat;
      pane("entries"); renderEntries();
    });
  });

  $("kbTags").innerHTML = topTags.length
    ? topTags.map(([t, n]) => `<button data-tag="${esc(t)}">${esc(t)}<b>${n}</b></button>`).join("")
    : `<p class="sub">لسه مفيش وسوم — ضيف وسوم للحالات عشان تتجمع.</p>`;
  $("kbTags").querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", () => {
      S.filters.tag = b.dataset.tag;
      $("filterTag").value = b.dataset.tag;
      pane("entries"); renderEntries();
    });
  });

  const groups = similarGroups();
  $("kbSimilar").innerHTML = groups.length
    ? groups.slice(0, 6).map((g) => `<div class="sim-group">
        <h4>${esc(g.label)}</h4>
        <p>${g.items.length} حالات شبه بعض${g.reason ? " — " + esc(g.reason) : ""}</p>
        <div class="sim-links">${g.items.slice(0, 5).map((e) => `<button data-open="${e.id}">${esc(e.title || "بدون عنوان")}</button>`).join("")}</div>
      </div>`).join("")
    : `<p class="sub">مفيش تجميع مقترح دلوقتي. كل ما تسجّل حالات أكتر، هتلاقي هنا حالات متشابهة بتترابط.</p>`;
  $("kbSimilar").querySelectorAll("[data-open]").forEach((b) => {
    b.addEventListener("click", () => openEntry(b.dataset.open));
  });
}

function similarGroups() {
  const byTag = {};
  S.entries.forEach((e) => {
    (e.tags || []).forEach((t) => {
      const k = normalize(t);
      if (!k) return;
      byTag[k] = byTag[k] || { label: t, items: [] };
      byTag[k].items.push(e);
    });
  });
  return Object.values(byTag)
    .filter((g) => g.items.length > 1)
    .map((g) => ({ ...g, reason: "وسم مشترك" }))
    .sort((a, b) => b.items.length - a.items.length);
}

function relatedTo(entry) {
  const tags = new Set((entry.tags || []).map(normalize));
  return S.entries
    .filter((e) => e.id !== entry.id)
    .map((e) => {
      let score = 0;
      if (e.category && e.category === entry.category) score += 2;
      (e.tags || []).forEach((t) => { if (tags.has(normalize(t))) score += 3; });
      const tw = new Set(tokens(entry.title));
      tokens(e.title).forEach((t) => { if (tw.has(t)) score += 1; });
      return { e, score };
    })
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.e);
}

function renderTeam() {
  const box = $("teamContent");
  if (!S.team) {
    box.innerHTML = `<div class="team-card">
      <p class="sub">مفيش فريق بعد. اعمل فريق وابعت رابط الدعوة لزمايلك، وكل الحالات هتظهرلهم حسب صلاحيتهم.</p>
      <div class="copy-row" style="margin-top:14px">
        <input id="teamNameInput" placeholder="اسم الفريق (مثال: فريق الحسابات)" style="flex:1 1 240px">
        <button class="btn btn-primary" id="btnCreateTeam">إنشاء فريق</button>
      </div>
    </div>`;
    $("btnCreateTeam").addEventListener("click", createTeam);
  } else {
    const isOwner = S.team.owner === S.user.uid;
    const rows = S.members.map((m) => {
      const mine = m.id === S.user.uid;
      const manage = isOwner && !mine && m.role !== "owner";
      return `<div class="team-row">
        <span class="avatar">${esc((m.name || m.email || "?").charAt(0).toUpperCase())}</span>
        <span>${esc(m.name || m.email || "عضو")}<br><small class="sub">${esc(m.email || "")}</small></span>
        <span class="spacer" style="margin-inline-start:auto"></span>
        ${manage ? `<select class="role-select" data-role-for="${esc(m.id)}">
            <option value="viewer" ${m.role === "viewer" ? "selected" : ""}>قراءة</option>
            <option value="editor" ${m.role === "editor" ? "selected" : ""}>تحرير</option>
          </select>
          <button class="icon-btn" data-remove-member="${esc(m.id)}" title="إزالة" aria-label="إزالة">✕</button>` : ""}
        <span class="role-pill ${m.role === "owner" ? "owner" : ""}">${m.role === "owner" ? "مالك" : m.role === "editor" ? "تحرير" : "قراءة"}</span>
      </div>`;
    }).join("");
    box.innerHTML = `<div class="team-card">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <h3 style="font-size:16px">${esc(S.team.name || "فريقي")}</h3>
        <span class="role-pill owner">${S.team.owner === S.user.uid ? "أنت المالك" : "عضو"}</span>
      </div>
      <div style="margin-top:12px">${rows || '<p class="sub">لسه مفيش أعضاء غيرك.</p>'}</div>
      ${S.team.owner === S.user.uid ? `
      <div style="margin-top:16px">
        <label class="field" style="max-width:260px"><span>صلاحية الدعوة</span>
          <select id="inviteRole">
            <option value="viewer">قراءة فقط</option>
            <option value="editor">قراءة وتحرير</option>
          </select>
        </label>
        <button class="btn btn-primary btn-sm" id="btnInvite">إنشاء رابط دعوة</button>
        <div id="inviteBox"></div>
      </div>` : `<p class="mini-note">الدعوات بيبعتها مالك الفريق.</p>`}
    </div>`;
    if (S.team.owner === S.user.uid) $("btnInvite").addEventListener("click", createInvite);
    wireTeamRows();
  }

  const shareBox = $("shareContent");
  shareBox.innerHTML = `<div class="team-card">
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
      <span>${S.profile.shareToken ? "المشاركة شغالة" : "المشاركة متوقفة"}</span>
      <span class="spacer" style="margin-inline-start:auto"></span>
      <button class="btn ${S.profile.shareToken ? "btn-outline" : "btn-primary"} btn-sm" id="btnToggleShare">${S.profile.shareToken ? "إيقاف الرابط" : "إنشاء رابط مشاركة"}</button>
    </div>
    <div id="shareBox"></div>
  </div>`;
  $("btnToggleShare").addEventListener("click", toggleShare);
  if (S.profile.shareToken) {
    const url = location.origin + location.pathname.replace(/index\.html$/, "") + "share.html?t=" + S.profile.shareToken;
    $("shareBox").innerHTML = `<div class="copy-row"><input value="${esc(url)}" readonly id="shareUrl"><button class="btn btn-outline btn-sm" id="btnCopyShare">نسخ</button>
      <a class="btn btn-outline btn-sm" href="${esc(url)}" target="_blank" rel="noopener">فتح</a></div>
      <p class="mini-note">الرابط بيعرض الحالات اللي عندك وقت التحديث. أي تعديل جديد بيظهر تلقائي.</p>`;
    $("btnCopyShare").addEventListener("click", () => copyText(url));
  }

  $("accountContent").innerHTML = `<div class="team-card">
    <div class="team-row"><span class="avatar">${esc((S.profile.name || "?").charAt(0).toUpperCase())}</span>
      <span>${esc(S.profile.name || "")}<br><small class="sub">${esc(S.user.email || "")}</small></span></div>
    <div class="danger-zone">
      <button class="btn btn-outline btn-sm" id="btnExportAllCsv">تصدير كل الحالات CSV</button>
      <button class="btn btn-outline btn-sm" id="btnExportAllPdf">تصدير كل الحالات PDF</button>
    </div>
  </div>`;
  $("btnExportAllCsv").addEventListener("click", () => exportCsv(S.entries));
  $("btnExportAllPdf").addEventListener("click", () => exportPdf(S.entries));
}

function renderAll() {
  renderHome();
  renderEntries();
  renderKb();
  renderTemplates();
  renderAnalytics();
  renderTeam();
  fillSelects();
  if (typeof getLang === "function" && getLang() === "en") {
    try { applyDom(document.body); } catch (e) { /* ignore */ }
  }
}

function fillSelects() {
  const catOpts = ['<option value="">كل التصنيفات</option>']
    .concat(CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`)).join("");
  $("filterCategory").innerHTML = catOpts;
  $("qCategory").innerHTML = CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  const tags = Array.from(new Set(S.entries.flatMap((e) => e.tags || []))).sort();
  $("filterTag").innerHTML = '<option value="">كل الوسوم</option>' + tags.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("");
  $("filterCategory").value = S.filters.cat;
  $("filterStatus").value = S.filters.status;
  $("filterTag").value = S.filters.tag;
  $("filterSort").value = S.filters.sort;
}
/* سجلّي — app logic (part 3: entry form, modal, attachments) */

function closeModal() { $("modalRoot").innerHTML = ""; document.body.style.overflow = ""; }

function openModal(html) {
  $("modalRoot").innerHTML = `<div class="modal-back"><div class="modal">${html}</div></div>`;
  document.body.style.overflow = "hidden";
  const back = $("modalRoot").querySelector(".modal-back");
  back.addEventListener("click", (ev) => { if (ev.target === back) closeModal(); });
  const cl = $("modalRoot").querySelector("[data-close]");
  if (cl) cl.addEventListener("click", closeModal);
}

async function openEntry(id) {
  const e = S.entries.find((x) => x.id === id);
  if (!e) return;
  const editable = canEdit(e);
  const rel = relatedTo(e);
  openModal(`
    <button class="icon-btn modal-close" data-close aria-label="إغلاق">✕</button>
    <h2>${esc(e.title || "بدون عنوان")}</h2>
    <div class="meta">
      <span class="status-pill ${e.status === "solved" ? "solved" : "open"}">${e.status === "solved" ? "اتحلت" : "معلقة"}</span>
      <span class="chip cat">${esc(e.category || "أخرى")}</span>
      <span>${fmtDate(e.createdAt)}</span>
      ${!e.isMine ? `<span>· ${esc(e.ownerName || "زميل")}</span>` : ""}
    </div>
    ${e.tags && e.tags.length ? `<div class="entry-meta">${e.tags.map((t) => `<span class="chip tag">#${esc(t)}</span>`).join("")}</div>` : ""}
    <div class="modal-section"><h3>المشكلة</h3><div class="modal-body">${esc(e.problem || "—")}</div></div>
    <div class="modal-section"><h3>الحل</h3><div class="modal-body">${esc(e.solution || "—")}</div></div>
    ${e.standardCode || e.standardRef ? `<div class="modal-section"><h3>المعيار / المرجع النظامي</h3><div class="std-box">${e.standardCode ? `<b>${esc(e.standardCode)}</b>` : ""}${e.standardRef ? `<span>${esc(e.standardRef)}</span>` : ""}</div></div>` : ""}
    ${e.followUpAt ? `<div class="modal-section"><h3>متابعة</h3><div class="modal-body">${e.status === "solved" ? "اتقفلت" : "مستحقة"} — ${fmtDate(e.followUpAt)}</div></div>` : ""}
    <div class="modal-section" id="attachmentsBox"><h3>المرفقات</h3><p class="sub">بيتم تحميلها…</p></div>
    ${rel.length ? `<div class="modal-section"><h3>حالات متشابهة</h3><div class="related-list">
        ${rel.map((r) => `<div class="related-item" data-rel="${r.id}">${esc(r.title || "بدون عنوان")}<span>${esc(r.category || "")}</span></div>`).join("")}
      </div></div>` : ""}
    ${e.isPublic && e.slug ? `<div class="modal-section"><h3>الصفحة العامة</h3><div class="copy-row"><input readonly value="${esc(PUBLIC_BASE + e.slug + "/")}" id="pubUrl"><button class="btn btn-outline btn-sm" id="btnCopyPub">نسخ اللينك</button><a class="btn btn-outline btn-sm" href="${esc(PUBLIC_BASE + e.slug + "/")}" target="_blank" rel="noopener">فتح</a></div><p class="mini-note">الصفحة الثابتة بتظهر لجوجل خلال ربع ساعة تقريبًا من النشر.</p></div>` : ""}
    <div class="modal-actions">
      <button class="btn btn-outline btn-sm" id="btnCopyEntry">نسخ كنص</button>
      <button class="btn btn-outline btn-sm" id="btnEntryPdf">PDF</button>
      <button class="btn btn-outline btn-sm" id="btnEntryImg">صورة</button>
      <button class="btn btn-outline btn-sm" id="btnEntrySanad">فاتورة في سند</button>
      ${editable ? `<button class="btn btn-outline btn-sm" id="btnEntryPublish">${e.isPublic ? "إلغاء النشر" : "انشر كصفحة عامة"}</button>` : ""}
      <span class="spacer"></span>
      ${editable ? `<button class="btn btn-outline btn-sm" id="btnEditEntry">تعديل</button>
      <button class="btn btn-danger btn-sm" id="btnDeleteEntry">حذف</button>` : `<span class="hint">قراءة فقط</span>`}
    </div>`);
  $("modalRoot").querySelectorAll("[data-rel]").forEach((el) => {
    el.addEventListener("click", () => openEntry(el.dataset.rel));
  });
  $("btnCopyEntry").addEventListener("click", () => copyText(entryAsText(e)));
  $("btnEntryPdf").addEventListener("click", () => printEntry(e));
  $("btnEntryImg").addEventListener("click", () => shareEntryImage(e));
  $("btnEntrySanad").addEventListener("click", () => openSanad(e));
  if ($("btnCopyPub")) $("btnCopyPub").addEventListener("click", () => copyText(PUBLIC_BASE + e.slug + "/"));
  if ($("btnEntryPublish")) $("btnEntryPublish").addEventListener("click", () => (e.isPublic ? unpublishEntry(e) : publishEntry(e)));
  if (editable) {
    $("btnEditEntry").addEventListener("click", () => openForm(e));
    $("btnDeleteEntry").addEventListener("click", () => deleteEntry(e));
  }
  loadAttachments(e);
}

async function loadAttachments(e) {
  const box = $("attachmentsBox");
  if (!box) return;
  if (!e.attachmentCount) { box.innerHTML = `<h3>المرفقات</h3><p class="sub">مفيش مرفقات.</p>`; return; }
  try {
    const snap = await getDocs(collection(db, "entries", e.id, "files"));
    if (!snap.size) { box.innerHTML = `<h3>المرفقات</h3><p class="sub">مفيش مرفقات.</p>`; return; }
    const html = snap.docs.map((d) => {
      const f = d.data();
      const src = `data:${f.type};base64,${f.data}`;
      if ((f.type || "").startsWith("image/")) {
        return `<div class="attach"><a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(f.name)}"></a>
          <a href="${src}" download="${esc(f.name)}">${esc(f.name)}</a></div>`;
      }
      return `<div class="attach"><a href="${src}" download="${esc(f.name)}">📄 ${esc(f.name)}</a></div>`;
    }).join("");
    box.innerHTML = `<h3>المرفقات</h3><div class="attach-list">${html}</div>`;
  } catch (err) {
    box.innerHTML = `<h3>المرفقات</h3><p class="sub">مش قادر أحمّل المرفقات دلوقتي.</p>`;
  }
}

function openForm(entry) {
  const e = entry || {};
  const isNew = !entry;
  openModal(`
    <button class="icon-btn modal-close" data-close aria-label="إغلاق">✕</button>
    <h2>${isNew ? "حالة جديدة" : "تعديل الحالة"}</h2>
    <div class="meta">${isNew ? "اكتب المهم بس — تقدر تكمّل بعدين." : "آخر تعديل: " + fmtDate(e.updatedAt || e.createdAt)}</div>
    <form id="entryForm">
      <label class="field"><span>العنوان</span><input id="fTitle" maxlength="120" required value="${esc(e.title || "")}" placeholder="مثال: فرق في جرد المخزون آخر الشهر"></label>
      <div class="grid-2">
        <label class="field"><span>التصنيف</span><select id="fCategory">${CATEGORIES.map((c) => `<option value="${esc(c)}" ${c === e.category ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
        <label class="field"><span>الحالة</span><select id="fStatus">
          <option value="open" ${(e.status || "open") === "open" ? "selected" : ""}>معلقة</option>
          <option value="solved" ${e.status === "solved" ? "selected" : ""}>اتحلت</option></select></label>
      </div>
      <label class="field"><span>المشكلة</span><textarea id="fProblem" rows="4" placeholder="ايه اللي حصل بالتفصيل…">${esc(e.problem || "")}</textarea></label>
      <label class="field"><span>الحل</span><textarea id="fSolution" rows="4" placeholder="ايه اللي عملته — القيد، الخطوات، المرجع…">${esc(e.solution || "")}</textarea></label>
      <div class="voice-row">
        <button type="button" class="btn btn-ghost btn-sm" data-voice="fProblem">🎤 المشكلة بالصوت</button>
        <button type="button" class="btn btn-ghost btn-sm" data-voice="fSolution">🎤 الحل بالصوت</button>
        <span class="hint" id="vHint"></span>
      </div>
      <label class="field"><span>الوسوم</span><input id="fTags" value="${esc((e.tags || []).join(", "))}" placeholder="تحصيل، مخصصات، ض.ق.م"></label>
      <div class="grid-2">
        <label class="field"><span>المعيار / المادة القانونية</span><select id="fStandard">${standardOptions(e.standardCode || "")}</select></label>
        <label class="field"><span>المرجع (فقرة / مادة)</span><input id="fStandardRef" value="${esc(e.standardRef || "")}" placeholder="مثال: الفقرة ٩ — شروط الاعتراف"></label>
      </div>
      <div class="grid-2">
        <label class="field"><span>متابعة في (اختياري)</span><input type="date" id="fFollowUp" value="${e.followUpAt ? new Date(e.followUpAt).toISOString().slice(0, 10) : ""}"></label>
        <label class="field"><span>قالب جاهز</span><select id="fTemplate"><option value="">— بدون قالب —</option>${templateOptions()}</select></label>
      </div>
      <div id="similarHint" class="mini-note"></div>
      <label class="file-field" style="margin-top:12px">
        <input type="file" id="fFile" accept="image/*,application/pdf" hidden>
        <span class="btn btn-ghost btn-sm">📎 إضافة مرفق (صورة أو PDF حتى ٥٠٠ ك.ب)</span>
        <span class="file-name" id="fFileName"></span>
      </label>
      <div class="modal-actions">
        <span class="spacer"></span>
        <button type="button" class="btn btn-ghost btn-sm" data-close>إلغاء</button>
        <button type="submit" class="btn btn-primary" id="fSave">حفظ</button>
      </div>
    </form>`);
  const fileInput = $("fFile");
  fileInput.addEventListener("change", () => {
    const f = fileInput.files[0];
    $("fFileName").textContent = f ? f.name : "";
  });
  const titleInput = $("fTitle");
  titleInput.addEventListener("input", () => suggestSimilar(titleInput.value, e.id));
  $("entryForm").addEventListener("submit", (ev) => { ev.preventDefault(); saveEntry(entry || null); });
  document.querySelectorAll("[data-voice]").forEach((b) => b.addEventListener("click", () => startVoice(b.dataset.voice)));
  if ($("fTemplate")) $("fTemplate").addEventListener("change", (ev) => applyTemplate(ev.target.value));
  titleInput.focus();
}

function suggestSimilar(title, skipId) {
  const box = $("similarHint");
  if (!box) return;
  const tw = new Set(tokens(title));
  if (tw.size < 2) { box.textContent = ""; return; }
  const hits = S.entries.filter((x) => x.id !== skipId).map((x) => {
    let s = 0;
    tokens(x.title).forEach((t) => { if (tw.has(t)) s++; });
    if (x.category && x.title && title && x.title.includes(title.slice(0, 8))) s += 2;
    return { x, s };
  }).filter((h) => h.s >= 2).sort((a, b) => b.s - a.s).slice(0, 2);
  box.innerHTML = hits.length
    ? "فيه حالات قريبة من العنوان ده: " + hits.map((h) => `<b>${esc(h.x.title)}</b>`).join(" · ")
    : "";
}

function compressImage(file) {
  return new Promise((resolve) => {
    if (!(file.type || "").startsWith("image/")) return resolve(file);
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const max = 1400;
      let { width: w, height: h } = img;
      if (w > max || h > max) {
        const r = Math.min(max / w, max / h);
        w = Math.round(w * r); h = Math.round(h * r);
      }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      canvas.toBlob((blob) => {
        URL.revokeObjectURL(url);
        if (!blob) return resolve(file);
        resolve(new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }));
      }, "image/jpeg", 0.75);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });
}

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result).split(",")[1] || "");
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}

async function saveFileFor(entryId, file) {
  if (!file) return 0;
  let f = file;
  if ((file.type || "").startsWith("image/")) f = await compressImage(file);
  if (f.size > 500 * 1024) throw new Error("المرفق أكبر من ٥٠٠ كيلوبايت — صغّره أو ارفعه PDF أصغر.");
  const data = await toBase64(f);
  await addDoc(collection(db, "entries", entryId, "files"), {
    name: f.name, type: f.type || "application/octet-stream", size: f.size,
    data, createdAt: serverTimestamp()
  });
  return 1;
}

async function saveEntry(existing) {
  const btn = $("fSave");
  const title = $("fTitle").value.trim();
  if (!title) { toast("اكتب عنوان المشكلة الأول.", true); return; }
  const status = $("fStatus").value;
  const followRaw = ($("fFollowUp") || {}).value || "";
  const payload = {
    title,
    category: $("fCategory").value,
    status,
    problem: $("fProblem").value.trim(),
    solution: $("fSolution").value.trim(),
    tags: parseTags($("fTags").value),
    standardCode: ($("fStandard") || {}).value || "",
    standardRef: (($("fStandardRef") || {}).value || "").trim(),
    followUpAt: followRaw ? new Date(followRaw + "T09:00:00").getTime() : null,
    solvedAt: status === "solved" ? ((existing && existing.solvedAt) || Date.now()) : null,
    updatedAt: serverTimestamp()
  };
  const file = $("fFile").files[0];
  btn.disabled = true; btn.textContent = "جاري الحفظ…";
  try {
    if (existing) {
      await updateDoc(doc(db, "entries", existing.id), payload);
      if (existing.isPublic && existing.slug) await syncPublic(existing.id, { ...existing, ...payload });
      if (file) {
        await saveFileFor(existing.id, file);
        await updateDoc(doc(db, "entries", existing.id), { attachmentCount: (existing.attachmentCount || 0) + 1 });
      }
      toast("اتحدّثت الحالة.");
    } else {
      const ref = await addDoc(collection(db, "entries"), {
        ...payload, owner: S.user.uid, ownerName: S.profile.name || S.user.email,
        teamId: S.profile.teamId || null, createdAt: serverTimestamp(), attachmentCount: 0, shareToken: null
      });
      if (file) {
        await saveFileFor(ref.id, file);
        await updateDoc(doc(db, "entries", ref.id), { attachmentCount: 1 });
      }
      toast("اتسجلت الحالة. 👌");
    }
    closeModal();
    await loadEntries();
    renderAll();
    await refreshShare();
  } catch (err) {
    toast(errMsg(err), true);
    btn.disabled = false; btn.textContent = "حفظ";
  }
}

async function deleteEntry(e) {
  if (!confirm("تحذف الحالة «" + (e.title || "") + "» نهائيًا؟")) return;
  try {
    await deleteDoc(doc(db, "entries", e.id));
    if (e.isPublic && e.slug) await deleteDoc(doc(db, "sharedEntries", "pub_" + e.slug)).catch(() => {});
    if (S.profile && S.profile.shareToken) {
      await deleteDoc(doc(db, "sharedEntries", S.profile.shareToken + "_" + e.id)).catch(() => {});
    }
    closeModal();
    await loadEntries();
    renderAll();
    toast("اتحذفت.");
  } catch (err) { toast(errMsg(err), true); }
}

async function submitQuick(ev) {
  ev.preventDefault();
  const btn = $("qSave");
  const title = $("qTitle").value.trim();
  if (!title) { toast("اكتب عنوان المشكلة.", true); return; }
  const file = $("qFile").files[0];
  btn.disabled = true; btn.textContent = "جاري الحفظ…";
  try {
    const ref = await addDoc(collection(db, "entries"), {
      title,
      category: $("qCategory").value,
      status: $("qStatus").value,
      problem: $("qProblem").value.trim(),
      solution: $("qSolution").value.trim(),
      tags: parseTags($("qTags").value),
      solvedAt: $("qStatus").value === "solved" ? Date.now() : null,
      standardCode: "", standardRef: "", followUpAt: null, isPublic: false, slug: null,
      owner: S.user.uid, ownerName: S.profile.name || S.user.email,
      teamId: S.profile.teamId || null,
      createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
      attachmentCount: 0, shareToken: null
    });
    if (file) {
      await saveFileFor(ref.id, file);
      await updateDoc(doc(db, "entries", ref.id), { attachmentCount: 1 });
    }
    $("quickForm").reset();
    $("qFileName").textContent = "";
    $("qHint").textContent = "";
    await loadEntries();
    renderAll();
    await refreshShare();
    toast("اتسجلت. تقدر تلاقيها في «الحالات».");
  } catch (err) {
    toast(err.message && err.message.includes("أكبر") ? err.message : errMsg(err), true);
  } finally {
    btn.disabled = false; btn.textContent = "سجّل الحالة";
  }
}
/* سجلّي — app logic (part 4: export, team, share, wiring, init) */

function copyText(txt) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => toast("اتنسخ.")).catch(() => toast("مش قادر أنسخ — انسخ يدوي.", true));
  } else {
    const ta = document.createElement("textarea");
    ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("اتنسخ."); } catch (e) { toast("مش قادر أنسخ.", true); }
    ta.remove();
  }
}

function download(name, text, type) {
  const blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

function exportCsv(list) {
  if (!list.length) { toast("مفيش حالات للتصدير.", true); return; }
  const rows = [["التاريخ", "العنوان", "التصنيف", "المعيار", "المرجع", "الوسوم", "الحالة", "المشكلة", "الحل", "متابعة", "منشورة"]];
  list.forEach((e) => rows.push([
    fmtDate(e.createdAt), e.title || "", e.category || "", e.standardCode || "", e.standardRef || "",
    (e.tags || []).join(" | "), e.status === "solved" ? "اتحلت" : "معلقة",
    e.problem || "", e.solution || "", e.followUpAt ? fmtDate(e.followUpAt) : "", e.isPublic ? "نعم" : "لا"
  ]));
  const csv = "\uFEFF" + rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\r\n");
  download("sijli-" + new Date().toISOString().slice(0, 10) + ".csv", csv, "text/csv;charset=utf-8");
  toast("اتصدّر ملف CSV.");
}

function exportPdf(list) {
  if (!list.length) { toast("مفيش حالات للتصدير.", true); return; }
  const items = list.map((e) => `
    <div class="p-item">
      <h3>${esc(e.title || "بدون عنوان")}</h3>
      <div class="p-meta">${esc(e.category || "")} · ${e.status === "solved" ? "اتحلت" : "معلقة"} · ${fmtDate(e.createdAt)}${(e.tags || []).length ? " · #" + e.tags.map(esc).join(" #") : ""}</div>
      ${e.problem ? `<div class="p-label">المشكلة</div><div class="p-text">${esc(e.problem)}</div>` : ""}
      ${e.solution ? `<div class="p-label">الحل</div><div class="p-text">${esc(e.solution)}</div>` : ""}
    </div>`).join("");
  $("printArea").innerHTML = `<div class="p-head"><h1>سجلّي — ${esc(S.profile.name || "")}</h1><span>${list.length} حالة · ${fmtDate(Date.now())}</span></div>${items}`;
  document.body.classList.add("printing");
  window.print();
  setTimeout(() => { document.body.classList.remove("printing"); }, 800);
}

/* ---------------- team ---------------- */
async function createTeam() {
  const name = ($("teamNameInput").value || "").trim() || "فريقي";
  try {
    const ref = await addDoc(collection(db, "teams"), { name, owner: S.user.uid, createdAt: serverTimestamp() });
    await setDoc(doc(db, "teams", ref.id, "members", S.user.uid), {
      name: S.profile.name || S.user.email, email: S.user.email, role: "owner", joinedAt: serverTimestamp()
    });
    await updateDoc(doc(db, "users", S.user.uid), { teamId: ref.id, teamRole: "owner" });
    S.profile.teamId = ref.id; S.profile.teamRole = "owner";
    await loadTeam();
    await loadEntries();
    await backfillTeamEntries();
    renderAll();
    toast("اتعمل الفريق. ابعت رابط الدعوة لزمايلك.");
  } catch (err) { toast(errMsg(err), true); }
}

async function createInvite() {
  const role = $("inviteRole").value;
  try {
    const code = Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 6);
    await setDoc(doc(db, "invites", code), { teamId: S.team.id, role, createdBy: S.user.uid, createdAt: serverTimestamp() });
    const url = location.origin + location.pathname.replace(/index\.html$/, "") + "?invite=" + code;
    $("inviteBox").innerHTML = `<div class="copy-row"><input value="${esc(url)}" readonly id="inviteUrl"><button class="btn btn-outline btn-sm" id="btnCopyInvite">نسخ</button></div>
      <p class="mini-note">اللي يفتح الرابط ويسجّل حساب هيتضم للفريق بصلاحية ${role === "editor" ? "تحرير" : "قراءة"}.</p>`;
    $("btnCopyInvite").addEventListener("click", () => copyText(url));
  } catch (err) { toast(errMsg(err), true); }
}

async function toggleShare() {
  try {
    if (S.profile.shareToken) {
      const token = S.profile.shareToken;
      const snap = await getDocs(collection(db, "sharedEntries"));
      await Promise.all(snap.docs.filter((d) => d.data().token === token).map((d) => deleteDoc(d.ref)));
      await deleteDoc(doc(db, "shareInfo", token)).catch(() => {});
      await updateDoc(doc(db, "users", S.user.uid), { shareToken: null });
      S.profile.shareToken = null;
      renderTeam();
      toast("اتوقف رابط المشاركة.");
      return;
    }
    const token = Math.random().toString(36).slice(2, 10);
    await setDoc(doc(db, "shareInfo", token), {
      owner: S.user.uid, ownerName: S.profile.name || S.user.email,
      teamName: S.team ? (S.team.name || "") : "", createdAt: serverTimestamp()
    });
    await updateDoc(doc(db, "users", S.user.uid), { shareToken: token });
    S.profile.shareToken = token;
    await syncShare(token);
    renderTeam();
    toast("اتعمل رابط المشاركة.");
  } catch (err) { toast(errMsg(err), true); }
}

async function syncShare(token) {
  const mine = S.entries.filter((e) => e.isMine);
  await Promise.all(mine.map((e) => setDoc(doc(db, "sharedEntries", token + "_" + e.id), {
    token, owner: S.user.uid, ownerName: S.profile.name || S.user.email,
    title: e.title || "", problem: e.problem || "", solution: e.solution || "",
    category: e.category || "", tags: e.tags || [], status: e.status || "open",
    createdAt: e.createdAt || 0, updatedAt: Date.now()
  })));
}


async function refreshShare() {
  if (!S.profile || !S.profile.shareToken) return;
  try { await syncShare(S.profile.shareToken); } catch (e) { /* share sync best-effort */ }
}

/* ---------------- wiring ---------------- */
function setAuthMode(mode) {
  S.authMode = mode;
  document.querySelectorAll(".auth-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.auth === mode));
  $("nameField").hidden = mode !== "signup";
  $("authSubmit").textContent = mode === "signup" ? "إنشاء الحساب" : "دخول";
  $("authPass").autocomplete = mode === "signup" ? "new-password" : "current-password";
  $("authError").hidden = true;
}

async function submitAuth(ev) {
  ev.preventDefault();
  const email = $("authEmail").value.trim();
  const pass = $("authPass").value;
  const name = $("authName").value.trim();
  const errBox = $("authError");
  errBox.hidden = true;
  if (!email || !pass) { errBox.textContent = "اكتب البريد وكلمة المرور."; errBox.hidden = false; return; }
  if (pass.length < 6) { errBox.textContent = "كلمة المرور لازم ٦ أحرف على الأقل."; errBox.hidden = false; return; }
  const btn = $("authSubmit");
  btn.disabled = true;
  try {
    if (S.authMode === "signup") {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      if (name) await updateProfile(cred.user, { displayName: name });
      S.user = cred.user;
    } else {
      await signInWithEmailAndPassword(auth, email, pass);
    }
  } catch (e) {
    errBox.textContent = errMsg(e);
    errBox.hidden = false;
  } finally {
    btn.disabled = false;
  }
}

function wire() {
  $("btnStart").addEventListener("click", () => { setAuthMode("signup"); show("view-auth"); });
  $("btnLogin").addEventListener("click", () => { setAuthMode("login"); show("view-auth"); });
  $("btnShowAuth").addEventListener("click", () => { setAuthMode("login"); show("view-auth"); });
  document.querySelectorAll(".auth-tab").forEach((t) => t.addEventListener("click", () => setAuthMode(t.dataset.auth)));
  $("authForm").addEventListener("submit", submitAuth);
  $("btnForgot").addEventListener("click", async () => {
    const email = $("authEmail").value.trim();
    if (!email) { $("authError").textContent = "اكتب بريدك الأول عشان نبعت رابط الاستعادة."; $("authError").hidden = false; return; }
    try { await sendPasswordResetEmail(auth, email); toast("بعتنالك رابط استعادة على البريد."); }
    catch (e) { $("authError").textContent = errMsg(e); $("authError").hidden = false; }
  });
  $("btnSignOut").addEventListener("click", () => signOut(auth));
  document.querySelectorAll(".pill").forEach((b) => b.addEventListener("click", () => pane(b.dataset.pane)));
  document.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => pane(b.dataset.goto)));
  $("btnNewEntryTop").addEventListener("click", () => openForm(null));
  $("quickForm").addEventListener("submit", submitQuick);
  $("qFile").addEventListener("change", () => {
    const f = $("qFile").files[0];
    $("qFileName").textContent = f ? f.name : "";
  });
  $("searchInput").addEventListener("input", (ev) => {
    S.filters.q = ev.target.value.trim();
    $("btnClearSearch").hidden = !S.filters.q;
    renderEntries();
  });
  $("btnClearSearch").addEventListener("click", () => {
    S.filters.q = ""; $("searchInput").value = ""; $("btnClearSearch").hidden = true; renderEntries();
  });
  $("filterCategory").addEventListener("change", (ev) => { S.filters.cat = ev.target.value; renderEntries(); });
  $("filterStatus").addEventListener("change", (ev) => { S.filters.status = ev.target.value; renderEntries(); });
  $("filterTag").addEventListener("change", (ev) => { S.filters.tag = ev.target.value; renderEntries(); });
  $("filterSort").addEventListener("change", (ev) => { S.filters.sort = ev.target.value; renderEntries(); });
  $("btnExportCsv").addEventListener("click", () => exportCsv(filtered()));
  $("btnExportPdf").addEventListener("click", () => exportPdf(filtered()));
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") closeModal(); });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => { wire(); setAuthMode("login"); boot(); });
} else {
  wire(); setAuthMode("login"); boot();
}

/* ================= الإضافات: صفحات عامة، معايير، صوت، تحليلات، كتاب، تحدي ================= */

const PUBLIC_BASE = "https://sijli.itqan-ifrs.com/c/";
const SANAD_URL = "https://hesabat.itqan-ifrs.com/";
const CAT_SLUG = {
  "ضريبة القيمة المضافة": "vat", "الزكاة والضريبة": "zakat", "الرواتب والمستحقات": "payroll",
  "المخزون والجرد": "inventory", "العملاء والتحصيل": "receivables", "الموردون والمشتريات": "payables",
  "القيود والتسويات": "adjustments", "الإقفال الشهري": "closing", "التقارير المالية": "statements",
  "الأصول الثابتة": "assets", "البرامج المحاسبية": "software", "العقود والإيجارات": "leases", "أخرى": "case"
};

/* ---- خيارات المعايير والقوالب ---- */
function standardOptions(selected) {
  const groups = {};
  STANDARDS.forEach((x) => { (groups[x.f] = groups[x.f] || []).push(x); });
  return ['<option value="">— بدون ربط —</option>'].concat(
    Object.keys(groups).map((f) => `<optgroup label="${esc(f)}">` +
      groups[f].map((x) => `<option value="${esc(x.code)}" ${x.code === selected ? "selected" : ""}>${esc(x.code)} — ${esc(x.name)}</option>`).join("") +
      "</optgroup>")
  ).join("");
}

function templateOptions() {
  return JOURNAL_TEMPLATES.map((t) => `<option value="${esc(t.id)}">${esc(t.title)} — ${esc(t.cat)}</option>`).join("");
}

function applyTemplate(id) {
  const t = JOURNAL_TEMPLATES.find((x) => x.id === id);
  if (!t) return;
  if ($("fTitle") && !$("fTitle").value.trim()) $("fTitle").value = t.title;
  if ($("fCategory")) $("fCategory").value = t.cat;
  if ($("fProblem") && !$("fProblem").value.trim()) $("fProblem").value = t.problem;
  if ($("fSolution")) $("fSolution").value = t.solution;
  if ($("fTags")) $("fTags").value = t.tags.join("، ");
  if ($("fStandard")) $("fStandard").value = t.standard || "";
  toast("اتحط القالب — عدّل اللي تحبه قبل الحفظ.");
}

/* ---- ملاحظة صوتية → نص ---- */
let _rec = null;
function startVoice(targetId) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const hint = $("vHint");
  if (!SR) {
    if (hint) hint.textContent = "المتصفح مش بيدعم الكتابة بالصوت — جرّب Chrome أو اكتب النص.";
    toast("مفيش دعم للصوت في المتصفح ده.", true);
    return;
  }
  if (_rec) { try { _rec.stop(); } catch (e) { /* ignore */ } _rec = null; return; }
  const field = $(targetId);
  if (!field) return;
  const rec = new SR();
  rec.lang = "ar-SA";
  rec.continuous = true;
  rec.interimResults = true;
  const base = field.value.trim() ? field.value.replace(/\s+$/, "") + "\n" : "";
  let finalText = "";
  rec.onresult = (ev) => {
    let interim = "";
    for (let i = ev.resultIndex; i < ev.results.length; i++) {
      const r = ev.results[i];
      if (r.isFinal) finalText += r[0].transcript + " ";
      else interim += r[0].transcript;
    }
    field.value = base + (finalText + interim).trim();
  };
  rec.onerror = (ev) => {
    const map = {
      "not-allowed": "لازم تسمح للمتصفح باستخدام الميكروفون من إعدادات الموقع.",
      "service-not-allowed": "الميكروفون ممنوع في المتصفح ده — استخدم Chrome أو اكتب النص.",
      "no-speech": "مسمعتش كلام — دوس تاني واتكلم قريب من الميكروفون.",
      "network": "التحويل محتاج إنترنت — اتأكد من الشبكة أو اكتب النص.",
      "audio-capture": "مفيش ميكروفون متاح على الجهاز."
    };
    if (hint) hint.textContent = map[ev.error] || "التحويل وقف (" + (ev.error || "خطأ") + ") — تقدر تكتب النص أو تجرب تاني.";
  };
  rec.onend = () => {
    _rec = null;
    if (hint) hint.textContent = finalText.trim()
      ? "خلص التسجيل — راجع النص وعدّله قبل الحفظ."
      : "مسمعتش حاجة — دوس الزرار تاني واتكلم قريب من الميكروفون، أو اكتب النص.";
  };
  try { rec.start(); } catch (e) { toast("مش قادر أبدأ التسجيل.", true); return; }
  _rec = rec;
  if (hint) hint.textContent = "بيسمع… اتكلم عادي، ودوس الزرار تاني عشان توقف.";
}

/* ---- فحص البيانات التعريفية قبل النشر ---- */
function scanSensitive(text) {
  const t = String(text || "");
  const hits = [];
  const push = (label, val) => {
    const v = String(val).trim();
    if (!v || hits.length >= 8) return;
    if (hits.some((h) => h.indexOf(v) > -1)) return;
    hits.push(label + ": " + v);
  };
  (t.match(/[\w.+-]+@[\w-]+\.[\w.]{2,}/g) || []).forEach((m) => push("بريد إلكتروني", m));
  (t.match(/\bSA\d{22}\b/gi) || []).forEach((m) => push("آيبان", m));
  (t.match(/(?:\+?\d[\d\s-]{8,}\d)/g) || []).forEach((m) => {
    const d = m.replace(/\D/g, "");
    if (d.length >= 9) push("رقم", m);
  });
  (t.match(/(?:العميل|الشركة|شركة|مؤسسة|مؤسسه|السيد|الأستاذ|الاستاذ|المهندس|الأخ|الشيخ|الدكتور|دكتور|أستاذ)\s+[\u0621-\u064A]{3,}/g) || []).forEach((m) => push("اسم بعد صفة", m));
  const okLatin = /^(IFRS|IAS|SOCPA|VAT|ZATCA|GOSI|GAAP|IFRIC|Excel|PDF|Word|Google|Saudi|Riyadh|Jeddah|EOSB|STC|Mada)$/;
  (t.match(/\b[A-Z][a-z]{2,}(?:\s+[A-Z][a-z]{2,})?\b/g) || [])
    .filter((w) => !okLatin.test(w.split(" ")[0]))
    .slice(0, 3).forEach((m) => push("اسم لاتيني", m));
  return hits;
}

function slugFor(entry) {
  const base = CAT_SLUG[entry.category] || "case";
  return base + "-" + Math.random().toString(36).slice(2, 7);
}

function confirmPublish(e, hits) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (v) => { if (!done) { done = true; resolve(v); } };
    openModal(`
      <button class="icon-btn modal-close" data-close aria-label="إغلاق">✕</button>
      <h2>نشر الحالة كصفحة عامة</h2>
      <div class="meta">اللينك والصفحة بيتعرض فيهم العنوان والمشكلة والحل بس. باقي حالاتك تفضل خاصة.</div>
      ${hits.length
        ? `<div class="warn-box"><b>لقيت حاجات ممكن تكون تعريفية:</b><ul>${hits.map((h) => `<li>${esc(h)}</li>`).join("")}</ul><p>شيل الأسماء والأرقام قبل النشر (زرار «تعديل»)، أو انشر زي ما هي لو دي مش بيانات عميل.</p></div>`
        : `<p class="mini-note">مفيش أسماء أو أرقام واضحة في النص — راجع بعينك برضه قبل النشر.</p>`}
      <div class="modal-section"><h3>معاينة العنوان</h3><div class="pub-preview"><b>${esc(e.title || "")}</b><p>${esc((e.problem || e.solution || "").slice(0, 220))}</p></div></div>
      <label class="check-row"><input type="checkbox" id="pubAck"><span>راجعت النص: مفيش اسم عميل أو رقم أو بيانات تعريف.</span></label>
      <div class="modal-actions"><span class="spacer"></span>
        <button class="btn btn-ghost btn-sm" data-close>إلغاء</button>
        <button class="btn btn-primary" id="pubGo" disabled>انشر</button>
      </div>`);
    const root = $("modalRoot");
    const ack = $("pubAck");
    const go = $("pubGo");
    if (ack) ack.addEventListener("change", () => { go.disabled = !ack.checked; });
    if (go) go.addEventListener("click", () => finish(true));
    root.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => finish(false)));
    const back = root.querySelector(".modal-back");
    if (back) back.addEventListener("click", (ev) => { if (ev.target === back) finish(false); });
  });
}

async function syncPublic(id, e) {
  if (!e || !e.slug) return;
  try {
    await setDoc(doc(db, "sharedEntries", "pub_" + e.slug), {
      token: "pub", isPublic: true, slug: e.slug,
      owner: S.user.uid, ownerName: S.profile.name || "",
      title: e.title || "", problem: e.problem || "", solution: e.solution || "",
      category: e.category || "", tags: e.tags || [], status: e.status || "open",
      standardCode: e.standardCode || "", standardRef: e.standardRef || "",
      createdAt: e.createdAt || Date.now(), updatedAt: Date.now(),
      publishedAt: e.publishedAt || Date.now()
    });
  } catch (err) { /* sync best-effort */ }
}

async function publishEntry(e) {
  const hits = scanSensitive([e.title, e.problem, e.solution, (e.tags || []).join(" ")].join("\n"));
  const ok = await confirmPublish(e, hits);
  if (!ok) return;
  const slug = e.slug || slugFor(e);
  try {
    await setDoc(doc(db, "sharedEntries", "pub_" + slug), {
      token: "pub", isPublic: true, slug,
      owner: S.user.uid, ownerName: S.profile.name || "",
      title: e.title || "", problem: e.problem || "", solution: e.solution || "",
      category: e.category || "", tags: e.tags || [], status: e.status || "open",
      standardCode: e.standardCode || "", standardRef: e.standardRef || "",
      createdAt: e.createdAt || Date.now(), updatedAt: Date.now(), publishedAt: Date.now()
    });
    await updateDoc(doc(db, "entries", e.id), { isPublic: true, slug, updatedAt: serverTimestamp() });
    await loadEntries();
    renderAll();
    closeModal();
    copyText(PUBLIC_BASE + slug + "/");
    toast("اتنشرت. اللينك اتنسخ — الصفحة الثابتة بتظهر خلال ربع ساعة.");
    const fresh = S.entries.find((x) => x.id === e.id);
    if (fresh) openEntry(fresh.id);
  } catch (err) { toast(errMsg(err), true); }
}

async function unpublishEntry(e) {
  if (!confirm("تلغي نشر الصفحة العامة للحالة دي؟ اللينك هيقف.")) return;
  try {
    if (e.slug) await deleteDoc(doc(db, "sharedEntries", "pub_" + e.slug)).catch(() => {});
    await updateDoc(doc(db, "entries", e.id), { isPublic: false, updatedAt: serverTimestamp() });
    await loadEntries();
    renderAll();
    closeModal();
    toast("اتلغى النشر.");
  } catch (err) { toast(errMsg(err), true); }
}

/* ---- تصدير حالة: نص / PDF / صورة / سند ---- */
function entryAsText(e) {
  const parts = ["[" + (e.category || "") + "] " + (e.title || "")];
  if (e.standardCode || e.standardRef) parts.push("المرجع: " + [e.standardCode, e.standardRef].filter(Boolean).join(" — "));
  if ((e.tags || []).length) parts.push("الوسوم: " + e.tags.map((t) => "#" + t).join(" "));
  if (e.problem) parts.push("المشكلة:\n" + e.problem);
  if (e.solution) parts.push("الحل:\n" + e.solution);
  if (e.isPublic && e.slug) parts.push(PUBLIC_BASE + e.slug + "/");
  return parts.join("\n\n");
}

function printEntry(e) {
  $("printArea").innerHTML = `<div class="p-item">
      <h3>${esc(e.title || "بدون عنوان")}</h3>
      <div class="p-meta">${esc(e.category || "")} · ${e.status === "solved" ? "اتحلت" : "معلقة"} · ${fmtDate(e.createdAt)}${e.standardCode ? " · " + esc(e.standardCode) : ""}${(e.tags || []).length ? " · #" + e.tags.map(esc).join(" #") : ""}</div>
      ${e.problem ? `<div class="p-label">المشكلة</div><div class="p-text">${esc(e.problem)}</div>` : ""}
      ${e.solution ? `<div class="p-label">الحل</div><div class="p-text">${esc(e.solution)}</div>` : ""}
      ${e.standardRef ? `<div class="p-label">المرجع</div><div class="p-text">${esc(e.standardRef)}</div>` : ""}
    </div>
    <div class="p-head"><h1>سجلّي — ${esc((S.profile && S.profile.name) || "")}</h1><span>${fmtDate(Date.now())}</span></div>`;
  document.body.classList.add("printing");
  window.print();
  setTimeout(() => document.body.classList.remove("printing"), 800);
}

function wrapLines(ctx, text, maxWidth) {
  const out = [];
  String(text || "").split("\n").forEach((para) => {
    const words = para.split(/\s+/).filter(Boolean);
    let line = "";
    words.forEach((w) => {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxWidth && line) { out.push(line); line = w; }
      else line = test;
    });
    out.push(line);
  });
  return out;
}

function shareEntryImage(e) {
  const W = 1080, H = 1350, PAD = 72;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  ctx.direction = "rtl";
  ctx.textAlign = "right";
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#0d7d74");
  grad.addColorStop(1, "#0a6159");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 150, W, H - 240);
  ctx.fillStyle = "rgba(255,255,255,.92)";
  ctx.font = "600 34px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  ctx.fillText("سجلّي — يوميات المحاسب", W - PAD, 92);
  let y = 230;
  ctx.fillStyle = "#0e1726";
  ctx.font = "700 52px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  wrapLines(ctx, e.title || "بدون عنوان", W - PAD * 2).slice(0, 3).forEach((ln) => { ctx.fillText(ln, W - PAD, y); y += 64; });
  y += 6;
  ctx.font = "600 28px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  ctx.fillStyle = "#0a6159";
  const meta = [e.category || "", e.standardCode || "", e.status === "solved" ? "اتحلت" : "معلقة"].filter(Boolean).join(" · ");
  ctx.fillText(meta, W - PAD, y); y += 46;
  ctx.fillStyle = "#e2e8ef"; ctx.fillRect(PAD, y, W - PAD * 2, 2); y += 40;
  const body = (e.problem ? "المشكلة:\n" + e.problem + "\n\n" : "") + (e.solution ? "الحل:\n" + e.solution : "");
  ctx.fillStyle = "#1f2a37";
  ctx.font = "400 32px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  const lines = wrapLines(ctx, body.slice(0, 900), W - PAD * 2);
  const maxLines = Math.floor((H - 300 - y) / 48);
  lines.slice(0, maxLines).forEach((ln) => { ctx.fillText(ln, W - PAD, y); y += 48; });
  if (lines.length > maxLines) { ctx.fillStyle = "#5b6b7c"; ctx.fillText("…", W - PAD, y); }
  ctx.fillStyle = "#0d7d74"; ctx.fillRect(0, H - 90, W, 90);
  ctx.fillStyle = "#fff";
  ctx.font = "600 28px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  ctx.fillText(e.isPublic && e.slug ? PUBLIC_BASE + e.slug + "/" : "sijli.itqan-ifrs.com", W - PAD, H - 34);
  const dataUrl = cv.toDataURL("image/png");
  const fname = "sijli-" + (e.title || "entry").slice(0, 24).replace(/\s+/g, "-") + ".png";
  openModal(`
    <button class="icon-btn modal-close" data-close aria-label="إغلاق">✕</button>
    <h2>صورة الحالة</h2>
    <div class="meta">تنزلها أو تبعتها على واتساب أو لينكدإن أو انستجرام.</div>
    <img class="share-img" src="${dataUrl}" alt="${esc(e.title || "حالة")}">
    <div class="modal-actions">
      <a class="btn btn-primary btn-sm" href="${dataUrl}" download="${esc(fname)}">تنزيل الصورة</a>
      <button class="btn btn-outline btn-sm" id="btnShareNative">مشاركة</button>
      <span class="spacer"></span>
      <button class="btn btn-ghost btn-sm" data-close>إغلاق</button>
    </div>`);
  const btn = $("btnShareNative");
  if (btn) btn.addEventListener("click", async () => {
    try {
      const blob = await new Promise((res) => cv.toBlob(res, "image/png"));
      const file = new File([blob], fname, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: e.title || "سجلّي" });
      } else {
        toast("المشاركة مش متاحة هنا — نزّل الصورة وابعتها.", true);
      }
    } catch (err) { /* cancelled */ }
  });
}

function openSanad(e) {
  copyText([e.title, e.problem, e.solution].filter(Boolean).join("\n\n"));
  window.open(SANAD_URL, "_blank", "noopener");
  toast("اتنسخت بيانات الحالة — افتح سند والصقها في فاتورة أو قيد.");
}

/* ---- الرئيسية: سلسلة الأيام، الإنجازات، المتابعات، تحدي الأسبوع ---- */
function dayKey(ms) {
  const d = new Date(ms || 0);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function calcStreak() {
  const days = {};
  S.entries.forEach((e) => { const k = dayKey(e.createdAt); if (k !== "1970-01-01") days[k] = 1; });
  const keys = Object.keys(days).sort();
  let longest = 0, run = 0, prev = null;
  keys.forEach((k) => {
    const t = new Date(k + "T00:00:00").getTime();
    run = prev !== null && t - prev === 86400000 ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = t;
  });
  let cur = 0;
  const d = new Date();
  if (!days[dayKey(d.getTime())]) d.setDate(d.getDate() - 1);
  while (days[dayKey(d.getTime())]) { cur++; d.setDate(d.getDate() - 1); }
  return { current: cur, longest, days: keys.length };
}

function achievements() {
  const total = S.entries.length;
  const solved = S.entries.filter((e) => e.status === "solved").length;
  const st = calcStreak();
  const tags = new Set();
  S.entries.forEach((e) => (e.tags || []).forEach((t) => tags.add(normalize(t))));
  const published = S.entries.filter((e) => e.isPublic).length;
  return [
    { label: "أول حالة", got: total >= 1 },
    { label: "١٠ حالات", got: total >= 10 },
    { label: "٥٠ حالة", got: total >= 50 },
    { label: "١٠٠ حالة", got: total >= 100 },
    { label: "٥ حالات محلولة", got: solved >= 5 },
    { label: "٢٥ حالة محلولة", got: solved >= 25 },
    { label: "٧ أيام متواصلة", got: st.longest >= 7 },
    { label: "٣٠ يوم متواصل", got: st.longest >= 30 },
    { label: "١٠ وسوم", got: tags.size >= 10 },
    { label: "نشرت حالة", got: published >= 1 }
  ];
}

function weekIndex() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((now - start) / 86400000);
  return Math.floor(days / 7) % WEEKLY_QUESTIONS.length;
}

function renderHomeExtras() {
  const box = $("homeExtras");
  if (!box) return;
  const st = calcStreak();
  const ach = achievements();
  const due = S.entries
    .filter((e) => e.followUpAt && (e.status || "open") === "open" && e.followUpAt <= Date.now() + 86400000)
    .sort((a, b) => a.followUpAt - b.followUpAt);
  const q = WEEKLY_QUESTIONS[weekIndex()];
  const wroteToday = S.entries.some((e) => dayKey(e.createdAt) === dayKey(Date.now()));
  const noNotify = !("Notification" in window) || Notification.permission !== "granted";

  box.innerHTML = `
    <div class="home-grid">
      <div class="mini-card streak-card">
        <div class="mc-head"><b>سلسلة الأيام</b><span class="chip">${isEn() ? `${st.days} day${st.days === 1 ? "" : "s"} with cases` : `${st.days} يوم فيه حالات`}</span></div>
        <div class="streak-num">${st.current}<small>${isEn() ? "day streak" : "يوم متواصل"}</small></div>
        <div class="mc-sub">${isEn() ? `Longest streak: ${st.longest} day${st.longest === 1 ? "" : "s"}` : `أطول سلسلة: ${st.longest} يوم`}</div>
        ${wroteToday ? `<div class="mc-ok">✓ ${esc(T("سجلت النهاردة"))}</div>` : `<div class="mc-warn">${esc(T("لسه ما سجلتش النهاردة —"))}<button class="link-btn" data-notify>${esc(T("فعّل تذكير"))}</button></div>`}
        <div class="ach-list">${ach.map((a) => `<span class="ach ${a.got ? "got" : ""}">${a.got ? "🏅" : "○"} ${esc(T(a.label))}</span>`).join("")}</div>
      </div>

      <div class="mini-card">
        <div class="mc-head"><b>متابعات مستحقة</b><span class="chip">${due.length}</span></div>
        ${due.length
          ? `<div class="fu-list">${due.slice(0, 5).map((e) => `<button class="fu-item" data-fu="${e.id}"><span>${esc(e.title || "بدون عنوان")}</span><small>${fmtShort(e.followUpAt)}</small></button>`).join("")}</div>`
          : `<p class="mc-sub">مفيش متابعات مستحقة. حدد «متابعة في» في أي حالة معلقة.</p>`}
      </div>

      <div class="mini-card chal-card">
        <div class="mc-head"><b>تحدي الأسبوع</b><span class="chip">${esc(q.ref || "")}</span></div>
        <p class="chal-q">${esc(q.q)}</p>
        <button class="btn btn-outline btn-sm" data-chal>اعرض الإجابة</button>
        <div id="chalAnswer" class="chal-a" hidden>${esc(q.a)}</div>
      </div>
    </div>`;
}

/* ---- التحليلات ---- */
function renderAnalytics() {
  const sum = $("anSummary");
  if (!sum) return;
  const total = S.entries.length;
  const solvedList = S.entries.filter((e) => e.status === "solved" && e.solvedAt && e.createdAt);
  const avgDays = solvedList.length
    ? solvedList.reduce((a, e) => a + Math.max(0, (e.solvedAt - e.createdAt) / 86400000), 0) / solvedList.length
    : 0;
  const published = S.entries.filter((e) => e.isPublic).length;
  const openDue = S.entries.filter((e) => e.followUpAt && (e.status || "open") === "open" && e.followUpAt <= Date.now()).length;
  sum.innerHTML = `
    <div class="kb-stat"><div class="k">إجمالي الحالات</div><div class="v">${total}</div></div>
    <div class="kb-stat"><div class="k">متوسط مدة الحل</div><div class="v">${avgDays ? avgDays.toFixed(1) : "—"}<small>${avgDays ? (isEn() ? " days" : " يوم") : ""}</small></div></div>
    <div class="kb-stat"><div class="k">منشورة كصفحات</div><div class="v">${published}</div></div>`;

  const byCat = {};
  S.entries.forEach((e) => { const c = e.category || "أخرى"; byCat[c] = (byCat[c] || 0) + 1; });
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const maxCat = cats.length ? cats[0][1] : 1;
  $("anCats").innerHTML = cats.length
    ? cats.map(([c, n]) => `<div class="an-row"><span class="an-label">${esc(c)}</span><span class="an-bar"><i style="width:${Math.round((n / maxCat) * 100)}%"></i></span><b class="an-num">${n}</b></div>`).join("")
    : `<p class="sub">لسه مفيش حالات.</p>`;

  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({ key: d.getFullYear() + "-" + d.getMonth(), label: new Intl.DateTimeFormat(isEn() ? "en-GB" : "ar-EG-u-nu-latn", { month: "short" }).format(d), n: 0 });
  }
  S.entries.forEach((e) => {
    const d = new Date(e.createdAt || 0);
    const k = d.getFullYear() + "-" + d.getMonth();
    const m = months.find((x) => x.key === k);
    if (m) m.n++;
  });
  const maxM = Math.max(1, ...months.map((m) => m.n));
  $("anMonths").innerHTML = `<div class="month-bars">${months.map((m) => `<div class="mb"><span class="mb-n">${m.n}</span><i style="height:${Math.round((m.n / maxM) * 100)}%"></i><span class="mb-l">${esc(m.label)}</span></div>`).join("")}</div>`;

  const tagCount = {};
  S.entries.forEach((e) => (e.tags || []).forEach((t) => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  const topTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 10);
  $("anMisc").innerHTML = `
    <div class="misc-grid">
      <div><h3 class="misc-h">أكتر الوسوم</h3><div class="tag-cloud">${topTags.length ? topTags.map(([t, n]) => `<button data-tag-jump="${esc(t)}">${esc(t)}<b>${n}</b></button>`).join("") : '<p class="sub">لسه مفيش وسوم.</p>'}</div></div>
      <div><h3 class="misc-h">متابعات فاتت موعدها</h3><p class="sub">${openDue ? (isEn() ? `${openDue} case${openDue === 1 ? "" : "s"} need follow-up` : openDue + " حالة محتاجة متابعة") : "مفيش — كله متظبط."}</p>
      <h3 class="misc-h" style="margin-top:14px">حالات مفتوحة من غير متابعة</h3><p class="sub">${S.entries.filter((e) => (e.status || "open") === "open" && !e.followUpAt).length}${isEn() ? " cases" : " حالة"}</p></div>
    </div>`;
  document.querySelectorAll("[data-tag-jump]").forEach((b) => b.addEventListener("click", () => {
    S.filters.tag = b.dataset.tagJump;
    if ($("filterTag")) $("filterTag").value = b.dataset.tagJump;
    pane("entries"); renderEntries();
  }));
}

/* ---- مكتبة القوالب ---- */
function renderTemplates() {
  const box = $("tplList");
  if (!box) return;
  const q = normalize(($("tplSearch") || {}).value || "");
  const cat = ($("tplCat") || {}).value || "";
  const list = JOURNAL_TEMPLATES.filter((t) => {
    if (cat && t.cat !== cat) return false;
    if (!q) return true;
    return normalize([t.title, t.cat, t.problem, t.solution, (t.tags || []).join(" "), t.standard].join(" ")).includes(q);
  });
  box.innerHTML = list.length ? list.map((t) => `<article class="tpl">
      <div class="tpl-top"><h3>${esc(t.title)}</h3><span class="chip cat">${esc(t.cat)}</span>${t.standard ? `<span class="chip std">${esc(t.standard)}</span>` : ""}</div>
      <p class="tpl-p">${esc(t.problem)}</p>
      <pre class="tpl-s">${esc(t.solution)}</pre>
      <div class="tpl-actions">
        <button class="btn btn-primary btn-sm" data-tpl-use="${t.id}">استخدم في حالة جديدة</button>
        <button class="btn btn-outline btn-sm" data-tpl-copy="${t.id}">نسخ</button>
      </div>
    </article>`).join("") : `<div class="empty"><strong>مفيش قوالب مطابقة</strong>جرّب كلمة تانية.</div>`;
}

/* ---- تصدير Excel وكتاب PDF ---- */
function exportXls(list) {
  const items = (list && list.length) ? list : S.entries;
  if (!items.length) { toast("مفيش حالات للتصدير.", true); return; }
  const head = ["التاريخ", "العنوان", "التصنيف", "المعيار", "المرجع", "الوسوم", "الحالة", "المشكلة", "الحل", "متابعة", "منشورة"];
  const rows = items.map((e) => [fmtDate(e.createdAt), e.title || "", e.category || "", e.standardCode || "", e.standardRef || "",
    (e.tags || []).join(" | "), e.status === "solved" ? "اتحلت" : "معلقة", e.problem || "", e.solution || "",
    e.followUpAt ? fmtDate(e.followUpAt) : "", e.isPublic ? "نعم" : "لا"]);
  const cell = (v) => `<Cell><Data ss:Type="String">${esc(String(v == null ? "" : v))}</Data></Cell>`;
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<?mso-application progid="Excel.Sheet"?>\n' +
    '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">' +
    '<Worksheet ss:Name="sijli"><Table><Row>' + head.map(cell).join("") + "</Row>" +
    rows.map((r) => "<Row>" + r.map(cell).join("") + "</Row>").join("") +
    "</Table></Worksheet></Workbook>";
  download("sijli-" + new Date().toISOString().slice(0, 10) + ".xls", xml, "application/vnd.ms-excel");
  toast(isEn() ? `Excel exported (${items.length} cases).` : "اتصدّر ملف Excel (" + items.length + " حالة).");
}

function exportBook(list) {
  const items = (list && list.length) ? list : S.entries;
  if (!items.length) { toast("مفيش حالات نعمل منها كتاب.", true); return; }
  const byCat = {};
  items.forEach((e) => { const c = e.category || "أخرى"; (byCat[c] = byCat[c] || []).push(e); });
  const cats = Object.keys(byCat).sort((a, b) => byCat[b].length - byCat[a].length);
  const standards = {};
  items.forEach((e) => { if (e.standardCode) standards[e.standardCode] = (standards[e.standardCode] || 0) + 1; });
  const name = (S.profile && S.profile.name) || "";
  const cover = `<div class="book-cover">
      <div class="bc-brand">سجلّي — يوميات المحاسب</div>
      <h1>مشاكل المحاسبين<br>وحلولها</h1>
      <p class="bc-sub">${isEn() ? `${items.length} practical cases from ${esc(name)}'s log` : `${items.length} حالة عملية من سجل ${esc(name)}`}</p>
      <p class="bc-date">${fmtDate(Date.now())}</p>
      <div class="bc-foot">sijli.itqan-ifrs.com</div>
    </div>`;
  const toc = `<div class="book-page"><h1 class="book-h1">الفهرس</h1>` +
    cats.map((c) => `<div class="toc-cat"><b>${esc(c)}</b> <span>${byCat[c].length} حالة</span><ol>${byCat[c].map((e) => `<li>${esc(e.title || "بدون عنوان")}</li>`).join("")}</ol></div>`).join("") + `</div>`;
  const body = cats.map((c) => `<div class="book-page"><h1 class="book-h1">${esc(c)}</h1>` +
    byCat[c].map((e) => `<div class="book-entry">
        <h2>${esc(e.title || "بدون عنوان")}</h2>
        <div class="be-meta">${e.status === "solved" ? "محلولة" : "مفتوحة"} · ${fmtDate(e.createdAt)}${e.standardCode ? " · " + esc(e.standardCode) : ""}${(e.tags || []).length ? " · " + e.tags.map((t) => esc("#" + t)).join(" ") : ""}</div>
        ${e.problem ? `<div class="be-label">المشكلة</div><div class="be-text">${esc(e.problem)}</div>` : ""}
        ${e.solution ? `<div class="be-label">الحل</div><div class="be-text">${esc(e.solution)}</div>` : ""}
        ${e.standardRef ? `<div class="be-ref">المرجع: ${esc(e.standardRef)}</div>` : ""}
      </div>`).join("") + `</div>`).join("");
  const keys = Object.keys(standards);
  const src = keys.length ? `<div class="book-page"><h1 class="book-h1">المصادر والمراجع</h1><ul class="book-src">` +
    keys.map((k) => `<li>${esc(k)} <span>(${standards[k]} حالة)</span></li>`).join("") +
    `</ul><p class="be-ref">المحتوى مجموع من سجل حالات شخصي بغرض المشاركة العلمية، وليس استشارة قانونية أو ضريبية. راجع الأنظمة والمعايير السارية قبل التطبيق.</p></div>` : "";
  $("printArea").innerHTML = cover + toc + body + src;
  document.body.classList.add("printing");
  window.print();
  setTimeout(() => document.body.classList.remove("printing"), 800);
  toast("اختار «حفظ كـ PDF» في نافذة الطباعة.");
}

/* ---- الفريق: تغيير الصلاحيات ---- */
function wireTeamRows() {
  document.querySelectorAll("[data-role-for]").forEach((sel) => sel.addEventListener("change", async () => {
    try {
      await updateDoc(doc(db, "teams", S.team.id, "members", sel.dataset.roleFor), { role: sel.value });
      toast("اتغيّرت الصلاحية.");
      await loadTeam(); renderTeam();
    } catch (err) { toast(errMsg(err), true); }
  }));
  document.querySelectorAll("[data-remove-member]").forEach((b) => b.addEventListener("click", async () => {
    if (!confirm("تشيل العضو من الفريق؟")) return;
    try {
      await deleteDoc(doc(db, "teams", S.team.id, "members", b.dataset.removeMember));
      toast("اتشال من الفريق.");
      await loadTeam(); renderTeam();
    } catch (err) { toast(errMsg(err), true); }
  }));
}

/* ---- تذكير محلي ---- */
function askNotify() {
  if (!("Notification" in window)) { toast("المتصفح مش بيدعم الإشعارات.", true); return; }
  Notification.requestPermission().then((p) => {
    if (p === "granted") {
      toast("التذكير اتفعّل — هنفكّرك لو ماسجلتش.");
      try { new Notification("سجلّي", { body: "هنفكّرك تسجّل حالة كل يوم." }); } catch (e) { /* ignore */ }
    } else toast("الإشعارات مرفوضة من المتصفح.", true);
  });
}

function checkReminders() {
  if (!S.user) return;
  const today = dayKey(Date.now());
  const wroteToday = S.entries.some((e) => dayKey(e.createdAt) === today);
  if (!wroteToday && "Notification" in window && Notification.permission === "granted" && !localStorage.getItem("sijli.remind." + today)) {
    try {
      new Notification("سجلّي — فاضل تسجّل النهاردة", { body: "اكتب المشكلة اللي قابلتك وحلها، وخلّي سجلك يكبر." });
      localStorage.setItem("sijli.remind." + today, "1");
    } catch (e) { /* ignore */ }
  }
}

/* ---- تشغيل الإضافات ---- */
function initFeatures() {
  if ($("btnExportXls")) $("btnExportXls").addEventListener("click", () => exportXls(S.entries));
  if ($("btnExportBook")) $("btnExportBook").addEventListener("click", () => exportBook(S.entries));
  if ($("tplCat")) {
    $("tplCat").innerHTML = '<option value="">كل الأنواع</option>' +
      Array.from(new Set(JOURNAL_TEMPLATES.map((t) => t.cat))).map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    $("tplCat").addEventListener("change", renderTemplates);
  }
  if ($("tplSearch")) $("tplSearch").addEventListener("input", renderTemplates);
  document.addEventListener("click", (ev) => {
    const t = ev.target.closest("[data-tpl-use]");
    if (t) { openForm(null); setTimeout(() => { if ($("fTemplate")) { $("fTemplate").value = t.dataset.tplUse; applyTemplate(t.dataset.tplUse); } }, 40); return; }
    const c = ev.target.closest("[data-tpl-copy]");
    if (c) { const tpl = JOURNAL_TEMPLATES.find((x) => x.id === c.dataset.tplCopy); if (tpl) copyText(tpl.title + "\n\n" + tpl.problem + "\n\n" + tpl.solution); return; }
    const ch = ev.target.closest("[data-chal]");
    if (ch) { const box = $("chalAnswer"); if (box) box.hidden = !box.hidden; return; }
    const fu = ev.target.closest("[data-fu]");
    if (fu) { openEntry(fu.dataset.fu); return; }
    const nt = ev.target.closest("[data-notify]");
    if (nt) { askNotify(); }
  });
  const iv = setInterval(() => { if (S.ready) { checkReminders(); clearInterval(iv); } }, 1500);
}

initFeatures();

/* ---- اللغة ---- */
let _langBusy = false;
function applyLangUI() {
  const b = $("btnLang");
  if (b) b.textContent = getLang() === "en" ? "ع" : "EN";
  document.documentElement.lang = getLang();
  document.documentElement.dir = getLang() === "en" ? "ltr" : "rtl";
  applyDom(document.body);
}
window.__sijliAfterLang = () => { if (S.user) renderAll(); applyLangUI(); };
function initLangUI() {
  const b = $("btnLang");
  if (b) b.addEventListener("click", () => { toggleLang(); });
  initLang();
  applyLangUI();
  const obs = new MutationObserver(() => {
    if (_langBusy || getLang() !== "en") return;
    _langBusy = true;
    try { applyDom(document.body); } catch (e) { /* ignore */ }
    setTimeout(() => { _langBusy = false; }, 40);
  });
  obs.observe(document.body, { childList: true, subtree: true, characterData: true });
}
initLangUI();
