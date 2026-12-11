// Đa ngôn ngữ cho jp_chuyen_nganh: chọn bằng ?lang=xx, bản dịch nằm trong index.i18n.json cạnh mỗi trang.
(function () {
  var STORE = "jlpt_ux_lang";
  var LANGS = ["vi", "en", "id", "th", "hi", "bn", "ne", "my"];

  function normalize(raw) {
    var base = String(raw || "").replace(/_/g, "-").toLowerCase().split("-")[0];
    return LANGS.indexOf(base) >= 0 ? base : "en";
  }

  function detect() {
    var m = location.search.match(/[?&]lang=([^&]+)/i);
    if (m) {
      var picked = normalize(m[1]);
      try { localStorage.setItem(STORE, picked); } catch (e) {}
      return picked;
    }
    try {
      var saved = localStorage.getItem(STORE);
      if (saved) return normalize(saved);
    } catch (e) {}
    return "en";
  }

  function clean(s) {
    return String(s || "").replace(/\s+/g, " ").trim();
  }

  function each(sel, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), fn);
  }

  var lang = detect();
  if (lang === "vi") return;

  function apply(map) {
    function get(s) {
      var key = clean(s);
      return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : "";
    }
    function tr(el) {
      var hit = get(el.textContent);
      if (hit) el.textContent = hit;
    }
    function attr(el, name) {
      var hit = get(el.getAttribute(name));
      if (hit) el.setAttribute(name, hit);
    }

    document.documentElement.lang = lang;
    if (get(document.title)) document.title = get(document.title);
    each("h1, .goal, .note, .ex-vi, figcaption, footer, .chip, .track span, h2 small", tr);
    // tiêu đề mục: chỉ thay phần chữ, giữ nguyên <small>
    each("main h2", function (el) {
      var node = el.firstChild;
      if (!node || node.nodeType !== 3) return;
      var hit = get(node.nodeValue);
      if (hit) node.nodeValue = hit + " ";
    });
    each("img[alt]", function (el) { attr(el, "alt"); });
    each("button[aria-label]", function (el) {
      var label = el.getAttribute("aria-label");
      if (get(label)) return attr(el, "aria-label");
      var word = label.match(/^Nghe (.+)$/);
      if (word && get("Nghe {w}")) el.setAttribute("aria-label", get("Nghe {w}").replace("{w}", word[1]));
    });
  }

  var marker = document.getElementById("minna-i18n");
  var src = marker && marker.getAttribute("data-src");
  if (!src) return;
  var xhr = new XMLHttpRequest();
  xhr.open("GET", src, true);
  xhr.onload = function () {
    if (xhr.status && (xhr.status < 200 || xhr.status >= 300)) return;
    var pack;
    try {
      pack = JSON.parse(xhr.responseText);
    } catch (e) {
      return;
    }
    var map = pack[lang + "Map"] || pack.enMap;
    if (map) apply(map);
  };
  xhr.send();
})();
