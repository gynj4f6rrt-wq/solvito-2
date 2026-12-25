const DAY_MS = 86_400_000;
const BENEFITS = {"spiti3":"Σπίτι μου 3","kideia":"Έξοδα Κηδείας από τον ΕΦΚΑ","epochiko":"Εποχικό Βοήθημα ΔΥΠΑ","apolyto":"Επίδομα Απόλυτης Αναπηρίας","aftoapascholoumenoi":"Βοήθημα Ανεργίας για Ελεύθερους Επαγγελματίες","anadochi":"Επίδομα Αναδοχής","agrotiki":"Βραβεία και Βοηθήματα Αγροτικής Εστίας","teli":"Τέλη Κυκλοφορίας 2027","akinisia":"Ακινησία Οχήματος","teli-amea":"Απαλλαγή από Τέλη Κυκλοφορίας λόγω Αναπηρίας","enfia":"Μείωση ΕΝΦΙΑ","ntantades":"Νταντάδες της Γειτονιάς","prolamvano":"Δωρεάν Προληπτικές Εξετάσεις","anakainisi":"Επιδότηση για Ανακαίνιση Σπιτιού","sitisi":"Δωρεάν Φαγητό για Φοιτητές","oreina":"Επίδομα Ορεινών Περιοχών","metakinisi":"Δελτίο Μετακίνησης για Άτομα με Αναπηρία","stegasi":"Επίδομα Ενοικίου","epistrofi":"Επιστροφή Ενοικίου","foititiko":"Φοιτητικό Στεγαστικό Επίδομα","youthpass":"Youth Pass","paidi":"Επίδομα Παιδιού (Α21)","gennisi":"Επίδομα Γέννησης","voucher":"Voucher Κατάρτισης ΔΥΠΑ","anergia":"Επίδομα Ανεργίας","tourismos":"Κοινωνικός Τουρισμός","thermansi":"Επίδομα Θέρμανσης","kot":"Φθηνότερο Ρεύμα (Κοινωνικό Τιμολόγιο)","eee":"Ελάχιστο Εγγυημένο Εισόδημα","syntaxi400":"Ετήσια Ενίσχυση Συνταξιούχων","mitrotita":"Επίδομα Μητρότητας για Εργαζόμενες","mitrotita-e":"Επίδομα Μητρότητας για Ελεύθερες Επαγγελματίες","paidikoi":"Voucher Παιδικού Σταθμού","makroxronia":"Επίδομα Μακροχρόνια Ανέργων","anapiria":"Αναπηρικά Επιδόματα","anasfalistoi":"Σύνταξη Ανασφάλιστων Υπερηλίκων","karta":"Ψηφιακή Κάρτα Ανεργίας","exousiodotisi":"Εξουσιοδότηση Χωρίς Ουρά","syntagi":"Συνταγές Γιατρού στο Κινητό"};
let period = 7;
let stats = {};
let database;
let money = (value) => Math.round(value || 0).toLocaleString("el-GR");
const $ = (id) => document.getElementById(id);
const dayKey = (back = 0) => {
  const local = new Date(Date.now() - back * DAY_MS);
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Athens", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(local);
  const part = (type) => parts.find((value) => value.type === type)?.value;
  return part("year") + "-" + part("month") + "-" + part("day");
};
const dateLabel = (daysBack) => {
  const date = new Date(Date.now() - daysBack * DAY_MS);
  return new Intl.DateTimeFormat("el-GR", { timeZone: "Europe/Athens", day: "numeric", month: "short" }).format(date);
};
const read = (day, key) => Number(stats[day]?.[key]) || 0;
const sum = (key, count, offset = 0) => {
  let total = 0;
  for (let i = offset; i < offset + count; i++) total += read(dayKey(i), key);
  return total;
};
const daily = (days, offset = 0) => Array.from({ length: days }, (_, index) => {
  const back = offset + days - index - 1;
  return { label: dateLabel(back), value: read(dayKey(back), "visit") };
});
const safePercent = (current, previous) => previous ? Math.round((current - previous) / previous * 100) : null;
const makeSvg = (values) => {
  const svg = $("chart");
  const width = Math.max(280, svg.clientWidth || 900);
  const height = svg.clientHeight || 280;
  const left = 44, right = 12, top = 18, bottom = 34;
  const max = Math.max(4, ...values.map((entry) => entry.value));
  const niceStep = Math.pow(10, Math.floor(Math.log10(max / 4)));
  const step = Math.max(1, Math.ceil(max / (4 * niceStep)) * niceStep);
  const ceiling = Math.ceil(max / step) * step;
  const x = (index) => left + (values.length < 2 ? (width - left - right) / 2 : index * (width - left - right) / (values.length - 1));
  const y = (value) => top + (1 - value / ceiling) * (height - top - bottom);
  const grid = [];
  for (let value = 0; value <= ceiling; value += step) {
    grid.push('<line x1="' + left + '" x2="' + width + '" y1="' + y(value) + '" y2="' + y(value) + '" stroke="#2c3932"/>');
    grid.push('<text x="' + (left - 8) + '" y="' + (y(value) + 5) + '" text-anchor="end" fill="#a9b8af" font-size="12">' + money(value) + '</text>');
  }
  const points = values.map((entry, index) => x(index).toFixed(1) + "," + y(entry.value).toFixed(1));
  const line = points.map((point, index) => (index ? "L" : "M") + point).join(" ");
  const area = line + " L" + x(values.length - 1) + "," + (height - bottom) + " L" + x(0) + "," + (height - bottom) + " Z";
  const labelIndices = [...new Set([0, Math.round((values.length - 1) / 2), values.length - 1])];
  const labels = labelIndices.map((index) => '<text x="' + x(index) + '" y="' + (height - 8) + '" text-anchor="' + (index === 0 ? "start" : index === values.length - 1 ? "end" : "middle") + '" fill="#a9b8af" font-size="12">' + values[index].label + '</text>').join("");
  svg.innerHTML = grid.join("") + '<path d="' + area + '" fill="#3fd68f" opacity=".12"/><path d="' + line + '" fill="none" stroke="#3fd68f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + labels;
};
const topBenefits = (count) => Object.keys(BENEFITS).map((key) => ({
  key, name: BENEFITS[key], opens: sum("o_" + key, count), official: sum("e_" + key, count),
  yes: sum("y_" + key, count), no: sum("n_" + key, count)
})).sort((a, b) => b.opens - a.opens || a.name.localeCompare(b.name, "el"));
const render = () => {
  const current = sum("visit", period);
  const previous = sum("visit", period, period);
  $("cap").textContent = period === 1 ? "Μπήκαν σήμερα" : "Μπήκαν τις τελευταίες " + period + " ημέρες";
  $("big").textContent = money(current);
  const change = safePercent(current, previous);
  $("change").textContent = change === null ? "Δεν υπάρχει ακόμη προηγούμενο διάστημα για σύγκριση." : (change > 0 ? "+" : "") + change + "% σε σχέση με τις προηγούμενες " + period + " ημέρες";
  $("say").textContent = !current ? "Δεν έχουν καταγραφεί επισκέψεις σε αυτό το διάστημα. Τα πραγματικά στατιστικά θα εμφανιστούν καθώς χρησιμοποιείται η σελίδα." : change === null ? "Η μέτρηση μόλις ξεκίνησε. Τα στατιστικά θα γίνουν πιο χρήσιμα όσο περνά ο καιρός." : change > 0 ? "Η σελίδα είχε περισσότερες επισκέψεις σε σχέση με το προηγούμενο αντίστοιχο διάστημα." : change < 0 ? "Η επισκεψιμότητα ήταν χαμηλότερη σε σχέση με το προηγούμενο αντίστοιχο διάστημα." : "Η επισκεψιμότητα έμεινε σταθερή σε σχέση με το προηγούμενο αντίστοιχο διάστημα.";
  makeSvg(period === 1 ? Array.from({ length: Math.max(1, new Date().getHours() + 1) }, (_, hour) => ({ label: String(hour).padStart(2, "0") + ":00", value: read(dayKey(), "h_" + String(hour).padStart(2, "0")) })) : daily(period));
  $("chart-read").textContent = period === 1 ? "Επισκέψεις ανά ώρα, ώρα Ελλάδας" : "Επισκέψεις ανά ημέρα";
  const opened = topBenefits(period).reduce((total, item) => total + item.opens, 0);
  const official = topBenefits(period).reduce((total, item) => total + item.official, 0);
  const yes = sum("yes", period), no = sum("no", period);
  const items = [["Τελείωσαν το ερωτηματολόγιο", sum("done", period)], ["Άνοιξαν οδηγίες", opened], ["Πήγαν στην επίσημη σελίδα", official], ["Μοιράστηκαν τη σελίδα", sum("share", period)]];
  $("cards").innerHTML = items.map(([label, value]) => '<div class="card"><p>' + label + '</p><b>' + money(value) + '</b></div>').join("");
  $("score").textContent = yes + no ? Math.round(yes / (yes + no) * 100) + "%" : "—";
  $("meter").hidden = !(yes + no);
  $("meter").firstElementChild.style.width = (yes + no ? yes / (yes + no) * 100 : 0) + "%";
  $("votes").textContent = yes + no ? money(yes) + " είπαν «Ναι» και " + money(no) + " είπαν «Όχι»." : "Δεν έχουν καταγραφεί ακόμη απαντήσεις.";
  const sorted = topBenefits(period);
  const ticker = $("tape");
  if (ticker) {
    const topics = sorted.filter((item) => item.opens > 0).slice(0, 12);
    const labels = topics.length
      ? topics.map((item) => item.name + " · " + money(item.opens) + (item.opens === 1 ? " άνοιγμα" : " ανοίγματα"))
      : ["Περιμένουμε τα πρώτα ανοίγματα οδηγιών"];
    ticker.replaceChildren(...[...labels, ...labels, ...labels, ...labels].map((label) => {
      const item = document.createElement("span");
      item.textContent = label;
      return item;
    }));
  }
  const withOpens = sorted.filter((item) => item.opens > 0).slice(0, 6);
  const max = Math.max(1, ...withOpens.map((item) => item.opens));
  $("popular").innerHTML = withOpens.length ? withOpens.map((item) => '<div class="popular-row"><span><span>' + item.name + '</span><b>' + money(item.opens) + '</b></span><span class="bar"><i style="width:' + Math.max(2, item.opens / max * 100) + '%"></i></span></div>').join("") : '<p class="empty">Δεν έχουν ανοιχτεί ακόμη οδηγοί.</p>';
  const rows = sorted.filter((item) => item.opens || item.official || item.yes || item.no);
  $("rows").innerHTML = rows.map((item) => '<tr><td>' + item.name + '</td><td>' + money(item.opens) + '</td><td>' + money(item.official) + '</td><td>' + (item.yes + item.no ? Math.round(item.yes / (item.yes + item.no) * 100) + "%" : "—") + '</td></tr>').join("");
  $("table-empty").hidden = rows.length > 0;
  document.querySelectorAll("[data-days]").forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.days) === period)));
};
const showLive = (snapshot) => {
  const now = Date.now();
  let active = 0;
  snapshot.forEach((child) => {
    const seen = Number(child.val()) || 0;
    if (seen > now - 120_000 && seen <= now + 30_000) active++;
  });
  $("live-count").textContent = active === 1 ? "1 άτομο online" : money(active) + " άτομα online";
};
export async function startDashboard() {
  const appSdk = await import("https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js");
  const authSdk = await import("https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js");
  const databaseSdk = await import("https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js");
  const appName = "ti-dikaioumai-live-presence";
  const app = appSdk.getApps().find((item) => item.name === appName);
  if (!app) throw new Error("Δεν βρέθηκε η σύνδεση Firebase.");
  database = databaseSdk.getDatabase(app, window.SITE_INFO?.zontana);
  const user = authSdk.getAuth(app).currentUser;
  if (!user || user.email?.toLowerCase() !== "janicenolli602@gmail.com" || !user.emailVerified) throw new Error("Η σύνδεση διαχειριστή έληξε.");
  const statsRef = databaseSdk.query(databaseSdk.ref(database, "stats"), databaseSdk.orderByKey(), databaseSdk.startAt(dayKey(180)));
  databaseSdk.onValue(statsRef, (snapshot) => {
    stats = snapshot.val() || {};
    render();
  }, () => { $("say").textContent = "Δεν μπόρεσα να διαβάσω τα στατιστικά. Έλεγξε τη σύνδεση και τους κανόνες Firebase."; });
  const liveRef = databaseSdk.query(databaseSdk.ref(database, "live"), databaseSdk.orderByValue(), databaseSdk.startAt(Date.now() - 120_000));
  databaseSdk.onValue(liveRef, showLive, () => { $("live-count").textContent = "Χωρίς σύνδεση"; });
  document.querySelectorAll("[data-days]").forEach((button) => button.addEventListener("click", () => {
    period = Number(button.dataset.days);
    render();
  }));
  window.addEventListener("resize", render);
}
