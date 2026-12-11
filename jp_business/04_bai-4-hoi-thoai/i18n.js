// Đa ngôn ngữ cho jp_business: chọn bằng ?lang=xx, bản dịch nằm trong index.i18n.json cạnh mỗi trang.
(function () {
  var STORE = "jlpt_ux_lang";
  // [hiện furigana, hiện nghĩa, hội thoại {n}, {n} câu, từ vựng, {n} từ, nghe cả đoạn, nghe câu này, nghe từ {w}]
  var UI = {
    "vi": ["Hiện furigana", "Hiện nghĩa", "Hội thoại {n}", "{n} câu", "Từ vựng", "{n} từ", "Nghe cả đoạn", "Nghe câu này", "Nghe từ {w}"],
    "en": ["Show furigana", "Show meaning", "Conversation {n}", "{n} lines", "Vocabulary", "{n} words", "Play whole conversation", "Play this line", "Play word {w}"],
    "zh": ["显示假名", "显示释义", "会话 {n}", "{n} 句", "词汇", "{n} 个词", "播放整段", "播放本句", "播放单词 {w}"],
    "zh-TW": ["顯示假名", "顯示釋義", "會話 {n}", "{n} 句", "詞彙", "{n} 個詞", "播放整段", "播放本句", "播放單字 {w}"],
    "ko": ["후리가나 보기", "뜻 보기", "회화 {n}", "{n}문장", "어휘", "단어 {n}개", "전체 듣기", "이 문장 듣기", "단어 듣기: {w}"],
    "ne": ["फुरिगाना देखाउनुहोस्", "अर्थ देखाउनुहोस्", "कुराकानी {n}", "{n} वाक्य", "शब्दावली", "{n} शब्द", "पूरै सुन्नुहोस्", "यो वाक्य सुन्नुहोस्", "शब्द सुन्नुहोस्: {w}"],
    "id": ["Tampilkan furigana", "Tampilkan arti", "Percakapan {n}", "{n} kalimat", "Kosakata", "{n} kata", "Putar seluruh percakapan", "Putar kalimat ini", "Putar kata {w}"],
    "pt": ["Mostrar furigana", "Mostrar significado", "Conversa {n}", "{n} frases", "Vocabulário", "{n} palavras", "Ouvir a conversa inteira", "Ouvir esta frase", "Ouvir a palavra {w}"],
    "my": ["ဖူရိဂနပြရန်", "အဓိပ္ပာယ်ပြရန်", "စကားပြော {n}", "ဝါကျ {n} ကြောင်း", "ဝေါဟာရ", "စကားလုံး {n} လုံး", "အားလုံးနားထောင်ရန်", "ဤဝါကျကို နားထောင်ရန်", "{w} ကို နားထောင်ရန်"],
    "si": ["ෆුරිගනා පෙන්වන්න", "තේරුම පෙන්වන්න", "සංවාදය {n}", "වාක්‍ය {n}", "වචන මාලාව", "වචන {n}", "සම්පූර්ණ සංවාදය අසන්න", "මෙම වාක්‍යය අසන්න", "{w} වචනය අසන්න"],
    "th": ["แสดงฟุริงานะ", "แสดงความหมาย", "บทสนทนา {n}", "{n} ประโยค", "คำศัพท์", "{n} คำ", "ฟังทั้งบท", "ฟังประโยคนี้", "ฟังคำว่า {w}"],
    "hi": ["फ़ुरिगाना दिखाएँ", "अर्थ दिखाएँ", "बातचीत {n}", "{n} वाक्य", "शब्दावली", "{n} शब्द", "पूरी बातचीत सुनें", "यह वाक्य सुनें", "शब्द सुनें: {w}"],
    "es": ["Mostrar furigana", "Mostrar significado", "Conversación {n}", "{n} frases", "Vocabulario", "{n} palabras", "Escuchar toda la conversación", "Escuchar esta frase", "Escuchar la palabra {w}"],
    "km": ["បង្ហាញហ្វូរីហ្គាណា", "បង្ហាញអត្ថន័យ", "ការសន្ទនា {n}", "{n} ប្រយោគ", "វាក្យសព្ទ", "{n} ពាក្យ", "ស្តាប់ទាំងអស់", "ស្តាប់ប្រយោគនេះ", "ស្តាប់ពាក្យ {w}"],
    "bn": ["ফুরিগানা দেখান", "অর্থ দেখান", "কথোপকথন {n}", "{n}টি বাক্য", "শব্দভাণ্ডার", "{n}টি শব্দ", "পুরোটা শুনুন", "এই বাক্যটি শুনুন", "শব্দটি শুনুন: {w}"],
    "ur": ["فوریگانا دکھائیں", "معنی دکھائیں", "گفتگو {n}", "{n} جملے", "ذخیرۂ الفاظ", "{n} الفاظ", "پوری گفتگو سنیں", "یہ جملہ سنیں", "لفظ سنیں: {w}"],
    "mn": ["Фуригана харуулах", "Утгыг харуулах", "Харилцан яриа {n}", "{n} өгүүлбэр", "Үгийн сан", "{n} үг", "Бүтнээр нь сонсох", "Энэ өгүүлбэрийг сонсох", "{w} үгийг сонсох"]
  };

  function normalize(raw) {
    var s = String(raw || "").replace(/_/g, "-").toLowerCase();
    if (/^zh-(tw|hk|mo|hant)/.test(s)) return "zh-TW";
    var base = s.split("-")[0];
    return UI[base] ? base : "en";
  }

  function detect() {
    var m = location.search.match(/[?&]lang=([^&]+)/i);
    if (m) return normalize(m[1]);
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
  try {
    localStorage.setItem(STORE, lang);
  } catch (e) {}
  if (lang === "vi") return;

  function apply(map) {
    var ui = UI[lang];
    function fill(i, key, val) {
      return ui[i].replace("{" + key + "}", val);
    }
    function tr(el) {
      var hit = map[clean(el.textContent)];
      if (hit) el.textContent = hit;
    }

    document.documentElement.lang = lang;
    if (map[clean(document.title)]) document.title = map[clean(document.title)];
    each("h1, .ex-vi", tr);
    // nghĩa của từ: chỉ thay phần chữ, giữ nguyên nhãn từ loại <i>
    each(".word-mean", function (el) {
      var node = el.firstChild;
      if (!node || node.nodeType !== 3) return;
      var hit = map[clean(node.nodeValue)];
      if (hit) node.nodeValue = hit + " ";
    });
    // âm Hán Việt chỉ có ích cho người Việt
    each(".word-hv", function (el) { el.hidden = true; });
    each("img[alt]", function (el) {
      var hit = map[clean(el.alt)];
      if (hit) el.alt = hit;
    });

    each("#t-furi", function (el) { el.textContent = ui[0]; });
    each("#t-mean", function (el) { el.textContent = ui[1]; });
    each("main h2", function (el) {
      var n = (el.firstChild.nodeValue.match(/\d+/) || [""])[0];
      el.firstChild.nodeValue = fill(2, "n", n) + " ";
      var small = el.querySelector("small");
      if (small) small.textContent = "· " + fill(3, "n", (small.textContent.match(/\d+/) || [""])[0]);
    });
    each("details.vocab summary", function (el) {
      el.firstChild.nodeValue = ui[4] + " ";
      var small = el.querySelector("small");
      if (small) small.textContent = fill(5, "n", (small.textContent.match(/\d+/) || [""])[0]);
    });
    each("footer", function (el) {
      var n = (el.textContent.match(/\d+/) || [""])[0];
      el.textContent = "会話 · " + fill(3, "n", n);
    });
    each(".track span", function (el) { el.textContent = ui[6]; });
    each("button[data-all]", function (el) { el.setAttribute("aria-label", ui[6]); });
    each(".line button[data-start]", function (el) { el.setAttribute("aria-label", ui[7]); });
    each("button[data-say]", function (el) {
      var w = el.parentNode.querySelector(".word-ja");
      el.setAttribute("aria-label", fill(8, "w", w ? w.textContent : ""));
    });
    if (lang === "ur") each(".ex-vi, .word-mean", function (el) { el.dir = "auto"; });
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
