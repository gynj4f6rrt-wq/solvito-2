// Κοινά εργαλεία για την εφαρμογή και τις σελίδες: προθεσμίες, ανάγνωση με φωνή, ανώνυμη μέτρηση.
(function (root) {
  var MIN = 86400000, code = "", speech = root.speechSynthesis, turn = 0, keep = [];
  function days(from, to) { return Math.round((Date.parse(to) - Date.parse(from)) / MIN); }
  // Ό,τι έχει ημερομηνία μπροστά του, με τη σειρά. Στα θέματα με πληρωμή η τελευταία περίοδος είναι ήδη εκπρόθεσμη.
  function deadlines(benefits, today) {
    var out = [];
    benefits.forEach(function (b) {
      var pay = (b.phases || []).filter(function (p, i, a) { return p[1] === "pay" && i < a.length - 1; });
      if (pay.length) pay.forEach(function (p) { if (p[0] >= today) out.push({ b: b, date: p[0], text: p[2] || b.deadline }); });
      else if (b.remind && b.remind[0] >= today) out.push({ b: b, date: b.remind[0], text: b.remind[1] });
    });
    return out.sort(function (x, y) { return x.date < y.date ? -1 : x.date > y.date ? 1 : 0; });
  }
  function stop() { turn++; if (speech) speech.cancel(); }
  // Διαβάζει προτάσεις μία μία, γιατί μερικοί browser κόβουν τα μεγάλα κείμενα. done("end" ή "novoice").
  function read(parts, lang, done) {
    stop();
    var mine = turn, code2 = { el: "el-GR", en: "en-GB", sq: "sq-AL", ru: "ru-RU" }[lang] || lang;
    var all = speech.getVoices(), voice = all.filter(function (v) { return v.lang.slice(0, 2).toLowerCase() === lang; })[0];
    if (all.length && !voice) return done("novoice");
    var to = { el: " έως ", en: " to ", sq: " deri ", ru: " до " }[lang], euro = { el: " ευρώ", en: " euros", sq: " euro", ru: " евро" }[lang];
    var list = [];
    parts.forEach(function (p) {
      String(p || "").replace(/€\s?(\d[\d.,]*\d|\d)(–\d[\d.,]*\d)?/g, function (m, x, y) { return x + (y || "") + " €"; }).replace(/\.\.+$/, ".").replace(/(\d)–(\d)/g, "$1" + to + "$2").replace(/\s?€/g, euro).replace(/τ\.μ\./g, "τετραγωνικά μέτρα").replace(/IBAN/g, lang === "el" ? "άιμπαν" : "IBAN")
        .replace(/([.!?;:])\s+/g, "$1\n").split("\n").forEach(function (s) { if (s.trim()) list.push(s.trim()); });
    });
    var started = false; keep = [];
    list.forEach(function (s, i) {
      var u = new root.SpeechSynthesisUtterance(s); u.lang = code2; u.rate = 0.95; if (voice) u.voice = voice;
      u.onstart = function () { started = true; };
      u.onend = function () { if (mine === turn && i === list.length - 1) done("end"); };
      u.onerror = function (e) { if (mine !== turn || e.error === "canceled" || e.error === "interrupted") return; stop(); done("novoice"); };
      keep.push(u); speech.speak(u);
    });
    setTimeout(function () { if (mine === turn && !started) { stop(); done("novoice"); } }, 5000);
  }
  // Ανώνυμη μέτρηση με GoatCounter, μόνο αν υπάρχει κωδικός στο stoixeia.js. Δεν στέλνει ποτέ απαντήσεις.
  function count(name) {
    if (code && root.goatcounter && root.goatcounter.count) root.goatcounter.count({ path: name, title: name, event: true });
  }
  var api = { deadlines: deadlines, days: days, canRead: !!(speech && root.SpeechSynthesisUtterance), read: read, stop: stop, count: count };
  if (typeof module !== "undefined") { module.exports = api; return; }
  root.VOITHOS = api;
  if (speech) { speech.getVoices(); root.addEventListener("pagehide", stop); }
  code = String((root.SITE_INFO || {}).metrisi || "").trim().replace(/^https?:\/\//, "").split(".")[0];
  if (!/^[a-z0-9-]+$/i.test(code)) code = "";
  if (code) {
    var s = document.createElement("script"); s.async = true; s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count"); document.head.appendChild(s);
  }
})(typeof window !== "undefined" ? window : this);
