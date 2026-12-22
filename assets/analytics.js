/* ═══════════════════════════════════════════════════════════════════════════
   상상 스튜디오 · 쿠키 없는 방문 · 도구 클릭 집계  (assets/analytics.js)
   2026-12-18 설치 · 대표 승인

   · 저장하는 것: 날짜(서울) · 페이지 · view/click · 클릭 대상 · 유입 표시 · 언어 · 횟수
   · 저장하지 않는 것: IP · User-Agent · 쿠키 · 세션 ID · 화면 크기 · 그 밖의 개인정보
   · 동작하는 곳: https://conpartner.github.io 공개 웹에서만.
     피클 앱 안 미니앱, 로컬 파일, 다른 호스트에서는 즉시 아무 일도 하지 않고 끝난다.
   · 브라우저의 '추적 안 함(DNT)' 또는 '전역 개인정보 제어(GPC)'가 켜져 있으면 세지 않는다.
   · 실패해도 화면에는 아무 영향이 없다(모든 호출을 조용히 무시).
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  var SB_URL = "https://qpuegxgtpbndymozphpz.supabase.co";
  var SB_KEY = "sb_publishable_oHe0FAYnxgMlXKnX1C3Kag_h0fGVcsl";

  try {
    if (location.protocol !== "https:" || location.hostname !== "conpartner.github.io") return;
    if (window.top !== window.self) return;
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;
  } catch (e) { return; }

  function clean(s, n) {
    return String(s == null ? "" : s).replace(/[^0-9A-Za-z가-힣._:@/-]/g, "").slice(0, n);
  }
  function pagePath() {
    var p = location.pathname.replace(/^\/+/, "");
    if (!p) p = "index.html";
    else if (/\/$/.test(p)) p += "index.html";
    return clean(p, 60) || "index.html";
  }
  function refLabel() {
    try {
      var m = /[?&]utm_source=([^&]*)/.exec(location.search || "");
      if (m) return "utm:" + clean(decodeURIComponent(m[1]).toLowerCase(), 40);
      var r = document.referrer || "";
      if (!r) return "";
      var h = new URL(r).hostname.replace(/^www\./, "");
      if (h === location.hostname) return "";
      return clean(h, 60);
    } catch (e) { return ""; }
  }
  var lang = "ko";
  try { lang = clean((document.documentElement.getAttribute("lang") || "ko").toLowerCase(), 8) || "ko"; } catch (e) {}

  var sent = {};
  function send(path, kind, target, ref) {
    var k = path + "|" + kind + "|" + target + "|" + ref;
    if (sent[k]) return;
    sent[k] = 1;
    try {
      fetch(SB_URL + "/rest/v1/rpc/web_hit", {
        method: "POST",
        keepalive: true,
        headers: {
          "apikey": SB_KEY,
          "Authorization": "Bearer " + SB_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          p_path: path, p_kind: kind, p_target: target || "",
          p_ref: ref || "", p_lang: lang
        })
      }).catch(function () {});
    } catch (e) {}
  }

  /* 방문 1회 */
  send(pagePath(), "view", "", refLabel());

  /* 클릭: ① data-track 지정 요소 ② 같은 사이트 안 페이지 링크 ③ 바깥 사이트 링크 ④ 도구 카드(data-open) */
  document.addEventListener("click", function (ev) {
    try {
      var el = ev.target;
      if (!el || !el.closest) return;
      if (el.closest("[data-notrack]")) return;
      var t = el.closest("[data-track]");
      if (t) { send(pagePath(), "click", clean(t.getAttribute("data-track"), 60), refLabel()); return; }
      var a = el.closest("a[href]");
      if (a) {
        var href = a.getAttribute("href") || "";
        if (!href || href.charAt(0) === "#" || /^(javascript:|mailto:|tel:)/i.test(href)) return;
        var abs = new URL(href, location.href);
        if (abs.hostname === location.hostname) {
          var lp = abs.pathname.replace(/^\/+/, "");
          if (!lp || /\/$/.test(lp)) lp += "index.html";
          send(pagePath(), "click", "go:" + (clean(lp, 60) || "index.html"), refLabel());
        } else {
          send(pagePath(), "click", "out:" + clean(abs.hostname.replace(/^www\./, ""), 60), refLabel());
        }
        return;
      }
      var tool = el.closest("[data-open]");
      if (tool) send(pagePath(), "click", "tool:" + clean(tool.getAttribute("data-open"), 40), refLabel());
    } catch (e) {}
  }, true);
})();
