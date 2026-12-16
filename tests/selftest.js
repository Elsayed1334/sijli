/* sجlي — اختبار ذاتي لكل تبويب. يشتغل بس مع ?selftest=1
   الاستخدام: افتح https://sijli.itqan-ifrs.com/?selftest=1 بعد تسجيل الدخول. */
(function () {
  "use strict";
  var PANES = ["home", "entries", "kb", "templates", "analytics", "team"];
  var NAMES_AR = { home: "الرئيسية", entries: "الحالات", kb: "قاعدة المعرفة", templates: "القوالب", analytics: "التحليلات", team: "الفريق" };
  var results = [];
  var errors = [];

  window.addEventListener("error", function (e) { errors.push(String(e.message || e.error || "error")); });
  var origErr = console.error;
  console.error = function () { try { errors.push(Array.prototype.join.call(arguments, " ")); } catch (_) {} return origErr.apply(console, arguments); };

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function txt(el) { return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim(); }
  function add(name, ok, note) { results.push({ name: name, ok: !!ok, note: note || "" }); }
  function q(s) { return document.querySelector(s); }
  function paneEl(p) { return document.getElementById("pane-" + p); }

  function badTokens(t) {
    return /undefined|NaN|\[object Object\]|Infinity/.test(t);
  }

  async function checkPane(p, lang) {
    var pill = document.querySelector('.pill[data-pane="' + p + '"]');
    if (!pill) { add(lang + "/" + p + ": زر التبويب موجود", false, "مفيش زر"); return; }
    pill.click();
    await wait(420);
    var el = paneEl(p);
    var visible = el && !el.hidden;
    add(lang + "/" + p + ": التبويب بيفتح", visible, visible ? "" : "التبويب فضل مخفي");
    var t = txt(el);
    add(lang + "/" + p + ": فيه محتوى", t.length > 60, t.length + " حرف");
    var kids = el ? Array.prototype.filter.call(el.querySelectorAll("*"), function (n) { return txt(n).length > 2; }).length : 0;
    add(lang + "/" + p + ": العناصر اترسمت", kids >= 3, kids + " عنصر فيه نص");
    add(lang + "/" + p + ": مفيش نصوص مكسورة", !badTokens(t), badTokens(t) ? "فيه undefined/NaN" : "");
    var err = el ? el.querySelector(".auth-error") : null;
    add(lang + "/" + p + ": مفيش بانر خطأ", !err || err.hidden, err ? txt(err).slice(0, 80) : "");
    if (lang === "EN") {
      // بنقيس واجهة الاستخدام بس: بنشيل بيانات المستخدم (الحالات، النصوص المكتوبة) قبل العدّ
      // بنقيس نصوص الواجهة بس (عناوين، أزرار، حقول، تبويبات) — مش بيانات المستخدم (أسماء، وسوم، حالات)
      var UI = "h1,h2,h3,h4,button,.pill,label > span,label.field > span,.block-head span,.misc-h,.stat .k,.kb-stat .k,.hint,.link-btn,th,.mini-card h3,.tab,.pane-head .sub,option,.modal-section h3";
      var uiEls = el.querySelectorAll(UI);
      var ui = Array.prototype.map.call(uiEls, function (n) {
        if (n.tagName === "BUTTON" && !n.className) return ""; // زر بدون كلاس = عنوان حالة من بيانات المستخدم
        return (n.tagName === "OPTION" || n.children.length === 0) ? n.textContent : "";
      }).join(" ").replace(/\s+/g, " ").trim();
      var dataSel = ".entry-list, .chip, .tag, .user-name, .avatar, option, .kb-item, .m-item, .pub-text, pre, textarea, .tpl-s, .std, #userName, h4";
      var dataParts = Array.prototype.map.call(el.querySelectorAll(dataSel), function (n) { return n.textContent || ""; });
      Array.prototype.forEach.call(el.querySelectorAll("button"), function (b) { if ((b.textContent || "").trim().length > 25) dataParts.push(b.textContent); });
      var un = document.getElementById("userName");
      if (un) dataParts.push(un.textContent || "");
      var dataText = dataParts.join(" ");
      var ar = (ui.match(/[\u0600-\u06FF]+/g) || []).filter(function (w) { return dataText.indexOf(w) < 0; });
      add(lang + "/" + p + ": ترجمة الواجهة", ar.length === 0, ar.length ? "فاضل: " + ar.slice(0, 8).join(" / ") : "نضيفة");
    }
  }

  async function run() {
    var box = document.createElement("div");
    box.id = "selftestBox";
    box.setAttribute("dir", "rtl");
    box.style.cssText = "position:fixed;inset:0;z-index:99999;overflow:auto;background:#0f172a;color:#e2e8f0;font:13px/1.6 system-ui,Tahoma,Arial;padding:18px";
    box.innerHTML = '<h2 style="margin:0 0 6px;font-size:16px">اختبار التبويبات — سجلّي</h2><div id="stProgress">بيشتغل…</div><div id="stRows" style="margin-top:10px"></div>';
    document.body.appendChild(box);

    // 0) حالة الدخول
    var navVisible = !q("#navPills").hidden;
    add("تسجيل الدخول: شريط التبويبات ظاهر", navVisible, navVisible ? "" : "محتاج تسجيل دخول");
    if (!navVisible) { render(); return; }

    // 1) كل تبويب مربوط بنافذة موجودة
    var pills = Array.prototype.slice.call(document.querySelectorAll(".pill"));
    add("عدد التبويبات = 6", pills.length === 6, pills.length + " تبويب");
    var missing = PANES.filter(function (p) { return !paneEl(p); });
    add("كل تبويب له نافذة", missing.length === 0, missing.join(","));

    // 2) عربي
    if (window.setLang) window.setLang("ar");
    await wait(300);
    for (var i = 0; i < PANES.length; i++) await checkPane(PANES[i], "AR");

    // 3) إنجليزي
    var btn = q("#btnLang");
    if (btn) { btn.click(); await wait(500); }
    var lang = document.documentElement.getAttribute("lang");
    add("زرار EN بيغيّر اللغة", lang === "en", "lang=" + lang + " dir=" + document.documentElement.getAttribute("dir"));
    add("الاتجاه LTR في الإنجليزي", document.documentElement.getAttribute("dir") === "ltr", "");
    for (var j = 0; j < PANES.length; j++) await checkPane(PANES[j], "EN");

    // 4) رجوع للعربي
    if (btn) { btn.click(); await wait(500); }
    add("الرجوع للعربي شغال", document.documentElement.getAttribute("lang") === "ar", "lang=" + document.documentElement.getAttribute("lang"));

    // 5) الأخطاء
    add("مفيش أخطاء JS أثناء الاختبار", errors.length === 0, errors.slice(0, 3).join(" | "));
    render();
  }

  function render() {
    var pass = results.filter(function (r) { return r.ok; }).length;
    var fail = results.length - pass;
    var rows = results.map(function (r) {
      var color = r.ok ? "#22c55e" : "#ef4444";
      return '<div style="padding:3px 0;border-bottom:1px solid #1e293b"><span style="color:' + color + ';font-weight:700">' + (r.ok ? "✓" : "✗") + '</span> ' +
        r.name + (r.note ? ' <span style="color:#94a3b8">— ' + r.note + '</span>' : "") + "</div>";
    }).join("");
    var head = '<div style="font-weight:700;font-size:15px;margin-bottom:8px">' +
      (fail === 0 ? '<span style="color:#22c55e">نجح كله: ' + pass + "/" + results.length + '</span>' : '<span style="color:#ef4444">فشل ' + fail + " من " + results.length + '</span>') + "</div>";
    document.getElementById("stProgress").innerHTML = head;
    document.getElementById("stRows").innerHTML = rows;
    window.__selftest = { pass: pass, fail: fail, total: results.length, results: results, errors: errors };
    console.log("[selftest] pass=" + pass + " fail=" + fail + " total=" + results.length);
  }

  if (document.readyState === "complete") setTimeout(run, 1500);
  else window.addEventListener("load", function () { setTimeout(run, 1500); });
})();
