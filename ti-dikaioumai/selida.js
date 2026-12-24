// Φτιάχνει το κείμενο κάθε σελίδας παροχής από το paroxes.js. Τρέχει και στον browser και στο χτίσιμο.
(function (root) {
  var TEXT = {
    el: { st: { open: "Ανοιχτό για αιτήσεις", auto: "Δίνεται χωρίς αίτηση", soon: "Αναμένεται σύντομα", check: "Δες αν είναι ανοιχτό", closed: "Έκλεισε προς το παρόν" },
      check: "Έλεγξε την επίσημη σελίδα", apply: "Μετάβαση στην επίσημη αίτηση", page: "Μετάβαση στην επίσημη σελίδα", app: "Τι δικαιούμαι;", crumb: "Διαδρομή", deadline: "Προθεσμία:", note: "Προσοχή:",
      what: "Τι είναι με απλά λόγια", who: "Για ποιον είναι", steps: "Βήμα βήμα", tip: "Καλό να ξέρεις:", docs: "Τι θα χρειαστείς", print: "Εκτύπωση λίστας", forget: "Να μην το ξεχάσεις", cal: "Βάλ' το στο ημερολόγιο", gcal: "Άνοιγμα στο Google Calendar",
      official: "Επίσημη σελίδα:", checked: "Έλεγχος στοιχείων:", source: "Πηγή:", how: "Πώς ελέγχουμε τα στοιχεία", wrong: "Βρήκες λάθος;", write: "Γράψε μας στο", subject: "Λάθος στο: ",
      more: "Μήπως δικαιούσαι και κάτι άλλο;", moreText: "Απάντησε σε λίγες απλές ερωτήσεις και δες ποιες από τις {n} παροχές σου ταιριάζουν.", start: "Ξεκίνα τώρα", related: "Σχετικές παροχές" },
    en: { st: { open: "Open for applications", auto: "Paid without applying", soon: "Expected soon", check: "Check if it is open", closed: "Closed for now" },
      check: "Check the official page", apply: "Go to the official application", page: "Go to the official page", app: "What am I entitled to?", crumb: "Breadcrumb", deadline: "Deadline:", note: "Please note:",
      what: "What it is, in simple words", who: "Who it is for", steps: "Step by step", tip: "Good to know:", docs: "What you will need", print: "Print the list", forget: "Don't forget it", cal: "Add to my calendar", gcal: "Open in Google Calendar",
      official: "Official page:", checked: "Information checked:", source: "Source:", how: "How we check the information", wrong: "Found a mistake?", write: "Write to us at", subject: "Mistake in: ",
      more: "Could you get something else too?", moreText: "Answer a few simple questions and see which of the {n} benefits fit you.", start: "Start now", related: "Related benefits" },
    sq: { st: { open: "Hapur për aplikime", auto: "Jepet pa aplikim", soon: "Pritet së shpejti", check: "Shihni nëse është hapur", closed: "Mbyllur për momentin" },
      check: "Kontrolloni faqen zyrtare", apply: "Shkoni te aplikimi zyrtar", page: "Shkoni te faqja zyrtare", app: "Çfarë më takon?", crumb: "Rruga", deadline: "Afati:", note: "Kujdes:",
      what: "Çfarë është, me fjalë të thjeshta", who: "Për kë është", steps: "Hap pas hapi", tip: "Mirë ta dini:", docs: "Çfarë do t'ju duhet", print: "Printo listën", forget: "Mos e harroni", cal: "Shtoje në kalendar", gcal: "Hape në Google Calendar",
      official: "Faqja zyrtare:", checked: "Të dhënat u kontrolluan:", source: "Burimi:", how: "Si i kontrollojmë të dhënat", wrong: "Gjetët një gabim?", write: "Na shkruani te", subject: "Gabim te: ",
      more: "Mund t'ju takojë edhe diçka tjetër?", moreText: "Përgjigjuni disa pyetjeve të thjeshta dhe shihni cilat nga {n} ndihmat ju përshtaten.", start: "Filloni tani", related: "Ndihma të ngjashme",
      warn: "Ky përkthim nuk është kontrolluar ende nga një folës i shqipes. Nëse ka ndryshime, vlen teksti greqisht dhe faqja zyrtare." },
    ru: { st: { open: "Приём заявлений открыт", auto: "Выплачивается без заявления", soon: "Скоро ожидается", check: "Проверьте, открыт ли приём", closed: "Сейчас закрыто" },
      check: "Проверьте официальную страницу", apply: "Перейти к официальному заявлению", page: "Перейти на официальную страницу", app: "Что мне положено?", crumb: "Навигация", deadline: "Срок:", note: "Внимание:",
      what: "Что это, простыми словами", who: "Для кого", steps: "Шаг за шагом", tip: "Полезно знать:", docs: "Что понадобится", print: "Распечатать список", forget: "Не забудьте", cal: "Добавить в календарь", gcal: "Открыть в Google Calendar",
      official: "Официальная страница:", checked: "Данные проверены:", source: "Источник:", how: "Как мы проверяем данные", wrong: "Нашли ошибку?", write: "Напишите нам:", subject: "Ошибка в: ",
      more: "Может быть, вам положено что-то ещё?", moreText: "Ответьте на несколько простых вопросов и узнайте, какие из {n} пособий вам подходят.", start: "Начать", related: "Похожие пособия",
      warn: "Этот перевод ещё не проверен носителем русского языка. Если есть расхождения, правильными считаются греческий текст и официальная страница." }
  };
  var NAMES = { el: "Ελληνικά", en: "English", sq: "Shqip", ru: "Русский" }, LOCALE = { en: "en-GB", sq: "sq-AL", ru: "ru-RU" };
  // Σύνδεσμοι για την ίδια σελίδα στις άλλες γλώσσες.
  function langs(lang, path) {
    return '<nav class="langs noprint" aria-label="Language / Γλώσσα"><div class="wrap">' + Object.keys(NAMES).map(function (c) {
      return '<a lang="' + c + '" hreflang="' + c + '"' + (c === lang ? ' aria-current="true"' : "") + ' href="' + (lang === "el" ? "../" : "../../") + (c === "el" ? "" : c + "/") + path + '/">' + NAMES[c] + "</a>";
    }).join("") + "</div></nav>" + (TEXT[lang].warn ? '<p class="warn noprint"><span class="wrap">' + TEXT[lang].warn + "</span></p>" : "");
  }
  function loc(b, lang) {
    var e = lang !== "el" && (b[lang] || b.en);
    if (!e) return b;
    var o = Object.assign({}, b, e);
    if (b.phases) o.phases = b.phases.map(function (p, i) { return [p[0], p[1], (e.phases && e.phases[i]) || undefined]; });
    if (b.remind) o.remind = [b.remind[0], e.remind];
    o.src = [e.src, b.src[1]];
    return o;
  }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function link(u) { return /^https:\/\//.test(u) ? esc(u) : "#"; }
  function now(b, today, L) {
    if (!b.phases) return b;
    var p = b.phases.filter(function (x) { return today <= x[0]; })[0] || ["", "check", L.check];
    return Object.assign({}, b, { status: p[1], deadline: p[2] || b.deadline });
  }
  function list(items, tag, cls) { return "<" + tag + ' class="' + cls + '">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</" + tag + ">"; }
  function human(d, lang) { if (LOCALE[lang]) return new Date(d + "T12:00:00Z").toLocaleDateString(LOCALE[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); var m = ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"], p = d.split("-"); return +p[2] + " " + m[p[1] - 1] + " " + p[0]; }
  function nextDay(d) { var x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10); }

  function render(id, data, site, today, lang) {
    var L = TEXT[lang] || TEXT.el, all = data.benefits.map(function (b) { return loc(b, lang); });
    var raw = all.filter(function (b) { return b.id === id; })[0];
    if (!raw) return "";
    var b = now(raw, today, L), host = new URL(b.url).hostname.replace("www.", "");
    var name = /gov\.gr$/.test(host) ? "gov.gr" : host;
    var go = (b.status === "open" && !b.infoOnly ? L.apply : L.page) + " (" + name + ")";
    var rel = all.filter(function (x) { return x.id !== id && x.cat === b.cat && x.slug; });
    all.forEach(function (x) { if (rel.length < 3 && x.id !== id && x.slug && rel.indexOf(x) < 0) rel.push(x); });
    rel = rel.slice(0, 3);
    var h = langs(lang, esc(b.slug)) + '<div class="top"><div class="wrap"><nav class="crumb" aria-label="' + L.crumb + '"><a href="../">' + L.app + '</a> <span aria-hidden="true">/</span> ' + esc(b.title) + "</nav><h1>" + esc(b.title) + "</h1>" +
      '<p class="st st-' + esc(b.status) + '">' + L.st[b.status] + "</p>" +
      '<p class="amount">' + esc(b.amount) + "</p>" + (b.amountNote ? '<p class="note">' + esc(b.amountNote) + "</p>" : "") +
      "<p><b>" + L.deadline + "</b> " + esc(b.deadline) + "</p>" + (b.note ? "<p><b>" + L.note + "</b> " + esc(b.note) + "</p>" : "") + "</div></div>";
    h += '<div class="wrap cols"><div><h2>' + L.what + '</h2><p class="big">' + esc(b.what) + "</p><h2>" + L.who + "</h2><p>" + esc(b.who) + "</p>" +
      "<h2>" + L.steps + "</h2>" + list(b.steps, "ol", "steps") + (b.tip ? '<p class="tip"><b>' + L.tip + '</b> ' + esc(b.tip) + "</p>" : "") + "</div>";
    h += '<div><h2>' + L.docs + '</h2>' + list(b.docs, "ul", "docs") +
      '<p class="noprint"><a class="btn" href="' + link(b.url) + '" target="_blank" rel="noopener noreferrer">' + esc(go) + "</a></p>" +
      '<p class="noprint"><button class="btn alt" type="button" id="print">' + L.print + '</button></p>';
    if (b.remind && b.remind[0] > today) {
      var d = b.remind[0].replace(/-/g, ""), e = nextDay(b.remind[0]).replace(/-/g, "");
      h += '<div class="noprint remind"><b>' + L.forget + '</b><p>' + human(b.remind[0], lang) + ": " + esc(b.remind[1]) + '</p><button class="btn alt" type="button" id="ics">' + L.cal + '</button>' +
        '<a class="small" href="https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=' + encodeURIComponent(b.title + ": " + b.remind[1]) + "&amp;dates=" + d + "/" + e + '" target="_blank" rel="noopener noreferrer">' + L.gcal + '</a></div>';
    }
    h += '<p class="src only"><b>' + L.official + '</b> ' + esc(decodeURI(b.url)) + '</p><p class="src">' + L.checked + ' ' + esc(lang === "el" ? data.dateText : human(data.checkedOn, lang)) + ".<br>" + L.source + " <a href=\"" + link(b.src[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(b.src[0]) + '</a><br><a class="noprint" href="../pos-elegchoume/">' + L.how + '</a></p>';
    if (site.email) h += '<p class="src noprint"><b>' + L.wrong + '</b> ' + L.write + ' <a href="mailto:' + esc(site.email) + "?subject=" + encodeURIComponent(L.subject + b.title) + '">' + esc(site.email) + "</a></p>";
    h += "</div></div>";
    h += '<div class="band noprint"><div class="wrap"><h2>' + L.more + '</h2><p>' + L.moreText.replace('{n}', all.length) + '</p><p><a class="btn dark" href="../">' + L.start + '</a></p></div></div>';
    h += '<div class="wrap noprint rel"><h2>' + L.related + '</h2><ul>' + rel.map(function (x) { return '<li><a href="../' + esc(x.slug) + '/">' + esc(x.title) + "</a><span>" + esc(x.amount) + "</span></li>"; }).join("") + "</ul></div>";
    return h;
  }
  function ics(b) {
    var f = function (t) { return String(t).replace(/([\\;,])/g, "\\$1"); };
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SOLVITO//Ti dikaioumai//EL", "BEGIN:VEVENT", "UID:" + b.id + "-" + b.remind[0] + "@solvito.gr",
      "DTSTAMP:" + new Date().toISOString().replace(/[-:]|\.\d+/g, ""), "DTSTART;VALUE=DATE:" + b.remind[0].replace(/-/g, ""), "DTEND;VALUE=DATE:" + nextDay(b.remind[0]).replace(/-/g, ""),
      "SUMMARY:" + f(b.title), "DESCRIPTION:" + f(b.remind[1]), "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + f(b.title), "TRIGGER:-P2DT14H", "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
  }
  function changes(data, lang) { return (data.changes || []).map(function (c) { return "<li><b>" + esc(human(c[0], lang)) + "</b> " + esc(c[{ el: 1, en: 2, sq: 3, ru: 4 }[lang]] || c[1]) + "</li>"; }).join(""); }

  if (typeof module !== "undefined") { module.exports = { render: render, changes: changes, esc: esc, human: human, TEXT: TEXT, langs: langs }; return; }
  var data = root.PAROXES, site = root.SITE_INFO || {}, main = document.querySelector("main[data-id]"), log = document.getElementById("changes");
  var lang = NAMES[document.documentElement.lang] ? document.documentElement.lang : "el";
  if (!data) return;
  document.querySelectorAll("[data-date]").forEach(function (x) { x.textContent = lang === "el" ? data.dateText : human(data.checkedOn, lang); });
  if (log) log.innerHTML = changes(data, lang);
  if (!main) return;
  var t = new Date(), today = t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
  var html = render(main.dataset.id, data, site, today, lang);
  if (html) main.innerHTML = html;
  var p = document.getElementById("print"), i = document.getElementById("ics");
  if (p) p.onclick = function () { root.print(); };
  if (i) i.onclick = function () {
    var b = data.benefits.filter(function (x) { return x.id === main.dataset.id; }).map(function (x) { return loc(x, lang); })[0], a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics(b)], { type: "text/calendar;charset=utf-8" })); a.download = b.slug + ".ics";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
  };
})(this);
