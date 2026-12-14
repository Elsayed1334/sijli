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
    return new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }).format(new Date(ms));
  } catch (e) { return new Date(ms).toLocaleDateString(); }
}
function fmtShort(ms) {
  if (!ms) return "";
  try {
    return new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "short" }).format(new Date(ms));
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
  ["home", "entries", "kb", "team"].forEach((p) => {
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
  const q = normalize(f.q);
  const words = q.split(" ").filter(Boolean);
  let list = S.entries.slice();
  if (f.cat) list = list.filter((e) => e.category === f.cat);
  if (f.status) list = list.filter((e) => (e.status || "open") === f.status);
  if (f.tag) list = list.filter((e) => e.tags.some((t) => normalize(t) === normalize(f.tag)));
  if (words.length) {
    list = list.filter((e) => {
      const hay = normalize([e.title, e.problem, e.solution, e.category, (e.tags || []).join(" ")].join(" "));
      return words.every((w) => hay.includes(w));
    });
  }
  list.sort((a, b) => f.sort === "old"
    ? (a.createdAt || 0) - (b.createdAt || 0)
    : (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
  return list;
}

function entryCard(e) {
  const q = S.filters.q;
  const status = e.status || "open";
  const snippet = e.problem || e.solution || "";
  const tags = (e.tags || []).slice(0, 4).map((t) => `<span class="chip tag">#${esc(t)}</span>`).join("");
  return `<article class="entry" data-id="${e.id}">
    <div class="entry-top">
      <h3>${hl(e.title || "بدون عنوان", q)}</h3>
      <span class="status-pill ${status}">${status === "solved" ? "اتحلت" : "معلقة"}</span>
    </div>
    <p class="entry-snip">${hl(snippet.slice(0, 220), q)}</p>
    <div class="entry-meta">
      <span class="chip cat">${esc(e.category || "أخرى")}</span>
      ${tags}
      <span class="spacer"></span>
      ${e.attachmentCount ? `<span class="att-badge">📎 ${e.attachmentCount}</span>` : ""}
      ${!e.isMine ? `<span class="att-badge">· ${esc(e.ownerName || "زميل")}</span>` : ""}
      <span class="att-badge">${fmtShort(e.createdAt)}</span>
    </div>
  </article>`;
}

function renderEntries() {
  const list = filtered();
  const box = $("entriesList");
  $("entriesCount").textContent = list.length
    ? `${list.length} حالة${S.filters.q ? ` فيها «${S.filters.q}»` : ""} من إجمالي ${S.entries.length}`
    : `مفيش نتايج — عندك ${S.entries.length} حالة محفوظة`;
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
  $("greeting").textContent = `${greet} يا ${name}`;
  const open = S.entries.filter((e) => (e.status || "open") === "open").length;
  $("greetingSub").textContent = open
    ? `عندك ${open} حالة معلقة. سجّل اللي حصل النهاردة قبل ما تنساه.`
    : "كل حالاتك محلولة — سجّل اللي بيحصل النهاردة.";
  renderStats();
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
        <div class="num">${v.total}<small>حالة · ${v.solved} اتحلت</small></div>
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
    const rows = S.members.map((m) => `<div class="team-row">
        <span class="avatar">${esc((m.name || m.email || "?").charAt(0).toUpperCase())}</span>
        <span>${esc(m.name || m.email || "عضو")}<br><small class="sub">${esc(m.email || "")}</small></span>
        <span class="spacer" style="margin-inline-start:auto"></span>
        <span class="role-pill ${m.role === "owner" ? "owner" : ""}">${m.role === "owner" ? "مالك" : m.role === "editor" ? "تحرير" : "قراءة"}</span>
      </div>`).join("");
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
  renderTeam();
  fillSelects();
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
    <div class="modal-section" id="attachmentsBox"><h3>المرفقات</h3><p class="sub">بيتم تحميلها…</p></div>
    ${rel.length ? `<div class="modal-section"><h3>حالات متشابهة</h3><div class="related-list">
        ${rel.map((r) => `<div class="related-item" data-rel="${r.id}">${esc(r.title || "بدون عنوان")}<span>${esc(r.category || "")}</span></div>`).join("")}
      </div></div>` : ""}
    <div class="modal-actions">
      <button class="btn btn-outline btn-sm" id="btnCopyEntry">نسخ كنص</button>
      <span class="spacer"></span>
      ${editable ? `<button class="btn btn-outline btn-sm" id="btnEditEntry">تعديل</button>
      <button class="btn btn-danger btn-sm" id="btnDeleteEntry">حذف</button>` : `<span class="hint">قراءة فقط</span>`}
    </div>`);
  $("modalRoot").querySelectorAll("[data-rel]").forEach((el) => {
    el.addEventListener("click", () => openEntry(el.dataset.rel));
  });
  $("btnCopyEntry").addEventListener("click", () => copyText(`[${e.category || ""}] ${e.title}\n\nالمشكلة:\n${e.problem || ""}\n\nالحل:\n${e.solution || ""}`));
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
      <label class="field"><span>الوسوم</span><input id="fTags" value="${esc((e.tags || []).join(", "))}" placeholder="تحصيل، مخصصات، ض.ق.م"></label>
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
  const payload = {
    title,
    category: $("fCategory").value,
    status: $("fStatus").value,
    problem: $("fProblem").value.trim(),
    solution: $("fSolution").value.trim(),
    tags: parseTags($("fTags").value),
    updatedAt: serverTimestamp()
  };
  const file = $("fFile").files[0];
  btn.disabled = true; btn.textContent = "جاري الحفظ…";
  try {
    if (existing) {
      await updateDoc(doc(db, "entries", existing.id), payload);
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
  const rows = [["التاريخ", "العنوان", "التصنيف", "الوسوم", "الحالة", "المشكلة", "الحل"]];
  list.forEach((e) => rows.push([
    fmtDate(e.createdAt), e.title || "", e.category || "", (e.tags || []).join(" | "),
    e.status === "solved" ? "اتحلت" : "معلقة", e.problem || "", e.solution || ""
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
