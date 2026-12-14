/* سجلّي — public read-only share view */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, getDoc, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig, isConfigured } from "./firebase-config.js";

const $ = (id) => document.getElementById(id);
const token = new URLSearchParams(location.search).get("t") || "";
let items = [];

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function normalize(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, "")
    .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
    .replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647")
    .replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
}
function fmtDate(ms) {
  if (!ms) return "";
  try { return new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }).format(new Date(ms)); }
  catch (e) { return ""; }
}

function render() {
  const q = normalize($("sSearch").value);
  const st = $("sStatus").value;
  let list = items.slice();
  if (st) list = list.filter((e) => (e.status || "open") === st);
  if (q) list = list.filter((e) => normalize([e.title, e.problem, e.solution, e.category, (e.tags || []).join(" ")].join(" ")).includes(q));
  $("sSub").textContent = list.length ? `${list.length} حالة معروضة` : "مفيش حالات مطابقة";
  $("sList").innerHTML = list.length ? list.map((e) => `
    <article class="s-entry">
      <h3>${esc(e.title || "بدون عنوان")}</h3>
      <div class="s-meta">
        <span class="status-pill ${e.status === "solved" ? "solved" : "open"}">${e.status === "solved" ? "اتحلت" : "معلقة"}</span>
        <span class="chip cat">${esc(e.category || "أخرى")}</span>
        <span>${fmtDate(e.createdAt)}</span>
      </div>
      ${(e.tags || []).length ? `<div class="s-meta">${e.tags.map((t) => `<span class="chip tag">#${esc(t)}</span>`).join("")}</div>` : ""}
      ${e.problem ? `<div class="s-label">المشكلة</div><div class="s-text">${esc(e.problem)}</div>` : ""}
      ${e.solution ? `<div class="s-label">الحل</div><div class="s-text">${esc(e.solution)}</div>` : ""}
    </article>`).join("")
    : `<div class="empty"><strong>مفيش نتايج</strong>جرّب كلمة تانية أو شيل الفلتر.</div>`;
}

async function boot() {
  if (!isConfigured) { $("sSub").textContent = "الإعداد ناقص."; return; }
  if (!token) { $("sSub").textContent = "الرابط ناقص رمز المشاركة."; return; }
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  try {
    const info = await getDoc(doc(db, "shareInfo", token));
    if (info.exists()) {
      const d = info.data();
      $("sTitle").textContent = "سجل حالات " + (d.ownerName || "محاسب");
      $("sSub").textContent = "مشاركة للقراءة فقط — جاري تحميل الحالات…";
    }
    const snap = await getDocs(query(collection(db, "sharedEntries"), where("token", "==", token)));
    items = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (!items.length) { $("sSub").textContent = "صاحب السجل لسه ما نشرش حالات، أو الرابط اتوقف."; return; }
    render();
  } catch (e) {
    $("sSub").textContent = "مش قادر أحمّل الحالات. تأكد من الرابط أو جرّب تاني بعد شوية.";
  }
}

$("sSearch").addEventListener("input", render);
$("sStatus").addEventListener("change", render);
boot();
