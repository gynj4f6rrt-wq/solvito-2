const firebaseBase = "https://www.gstatic.com/firebasejs/13.5.0/";
const [appSdk, authSdk, databaseSdk] = await Promise.all([
  import(firebaseBase + "firebase-app.js"),
  import(firebaseBase + "firebase-auth.js"),
  import(firebaseBase + "firebase-database.js")
]);

const firebaseConfig = {
  apiKey: "AIzaSyArs_XtPjd_Jrur2a1sMwqyjFCnzK1WxmM",
  authDomain: "solvito-admin.firebaseapp.com",
  projectId: "solvito-admin",
  storageBucket: "solvito-admin.firebasestorage.app",
  messagingSenderId: "733390887070",
  appId: "1:733390887070:web:fa24b6f21627cd78d1438f"
};
const appName = "ti-dikaioumai-live-presence";
const app = appSdk.getApps().find((item) => item.name === appName)
  || appSdk.initializeApp(firebaseConfig, appName);
const auth = authSdk.getAuth(app);
const databaseUrl = window.SITE_INFO?.zontana;
if (!databaseUrl) throw new Error("Realtime Database is not configured");
const database = databaseSdk.getDatabase(app, databaseUrl);

const dayKey = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Athens", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type)?.value;
  return get("year") + "-" + get("month") + "-" + get("day");
};
const hourKey = () => {
  const value = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Athens", hour: "2-digit", hourCycle: "h23"
  }).format(new Date());
  return "h_" + value;
};
const record = (key) => {
  if (!/^(visit|done|share|yes|no|h_(0[0-9]|1[0-9]|2[0-3])|[oeyn]_[a-z0-9-]{1,32})$/.test(key)) return;
  const target = databaseSdk.ref(database, "stats/" + dayKey() + "/" + key);
  databaseSdk.runTransaction(target, (current) =>
    Number.isSafeInteger(current) && current >= 0 ? current + 1 : 1,
    { applyLocally: false }
  ).catch(() => {});
};

await authSdk.setPersistence(auth, authSdk.inMemoryPersistence);
const { user } = auth.currentUser
  ? { user: auth.currentUser }
  : await authSdk.signInAnonymously(auth);

const presenceRef = databaseSdk.ref(database, "live/" + user.uid);
const updatePresence = () => databaseSdk.set(presenceRef, Date.now()).catch(() => {});
await databaseSdk.onDisconnect(presenceRef).remove().catch(() => {});
await updatePresence();
const heartbeat = setInterval(() => {
  if (!document.hidden) updatePresence();
}, 30_000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updatePresence();
});
window.addEventListener("pagehide", () => {
  clearInterval(heartbeat);
  databaseSdk.remove(presenceRef).catch(() => {});
}, { once: true });

try {
  const counted = sessionStorage.getItem("td-page-view-counted");
  if (!counted) {
    sessionStorage.setItem("td-page-view-counted", "1");
    record("visit");
    record(hourKey());
  }
} catch {
  record("visit");
  record(hourKey());
}

const benefitNames = {"spiti3":"Σπίτι μου 3","kideia":"Έξοδα Κηδείας από τον ΕΦΚΑ","epochiko":"Εποχικό Βοήθημα ΔΥΠΑ","apolyto":"Επίδομα Απόλυτης Αναπηρίας","aftoapascholoumenoi":"Βοήθημα Ανεργίας για Ελεύθερους Επαγγελματίες","anadochi":"Επίδομα Αναδοχής","agrotiki":"Βραβεία και Βοηθήματα Αγροτικής Εστίας","teli":"Τέλη Κυκλοφορίας 2027","akinisia":"Ακινησία Οχήματος","teli-amea":"Απαλλαγή από Τέλη Κυκλοφορίας λόγω Αναπηρίας","enfia":"Μείωση ΕΝΦΙΑ","ntantades":"Νταντάδες της Γειτονιάς","prolamvano":"Δωρεάν Προληπτικές Εξετάσεις","anakainisi":"Επιδότηση για Ανακαίνιση Σπιτιού","sitisi":"Δωρεάν Φαγητό για Φοιτητές","oreina":"Επίδομα Ορεινών Περιοχών","metakinisi":"Δελτίο Μετακίνησης για Άτομα με Αναπηρία","stegasi":"Επίδομα Ενοικίου","epistrofi":"Επιστροφή Ενοικίου","foititiko":"Φοιτητικό Στεγαστικό Επίδομα","youthpass":"Youth Pass","paidi":"Επίδομα Παιδιού (Α21)","gennisi":"Επίδομα Γέννησης","voucher":"Voucher Κατάρτισης ΔΥΠΑ","anergia":"Επίδομα Ανεργίας","tourismos":"Κοινωνικός Τουρισμός","thermansi":"Επίδομα Θέρμανσης","kot":"Φθηνότερο Ρεύμα (Κοινωνικό Τιμολόγιο)","eee":"Ελάχιστο Εγγυημένο Εισόδημα","syntaxi400":"Ετήσια Ενίσχυση Συνταξιούχων","mitrotita":"Επίδομα Μητρότητας για Εργαζόμενες","mitrotita-e":"Επίδομα Μητρότητας για Ελεύθερες Επαγγελματίες","paidikoi":"Voucher Παιδικού Σταθμού","makroxronia":"Επίδομα Μακροχρόνια Ανέργων","anapiria":"Αναπηρικά Επιδόματα","anasfalistoi":"Σύνταξη Ανασφάλιστων Υπερηλίκων","karta":"Ψηφιακή Κάρτα Ανεργίας","exousiodotisi":"Εξουσιοδότηση Χωρίς Ουρά","syntagi":"Συνταγές Γιατρού στο Κινητό"};
const keyByName = new Map(Object.entries(benefitNames).map(([key, name]) => [name.trim().toLocaleLowerCase("el-GR"), key]));
let activeGuide = "";
let lastCompletionStep = 0;
let completionRecorded = false;

const findBenefitKey = (text) => {
  const normalized = String(text || "").replace(/\s+/g, " ").trim().toLocaleLowerCase("el-GR");
  for (const [name, key] of keyByName) if (normalized.includes(name)) return key;
  return "";
};
const markCompletedIfVisible = () => {
  if (completionRecorded) return;
  const progress = document.querySelector('[role="progressbar"], progress');
  const label = progress?.getAttribute("aria-valuenow");
  if (label) lastCompletionStep = Math.max(lastCompletionStep, Number(label) || 0);
  const text = document.getElementById("root")?.innerText || "";
  const resultShown = /αποτελέσματα|βρέθηκαν|μπορεί να δικαιούσαι/i.test(text);
  if (resultShown && lastCompletionStep >= 5) {
    completionRecorded = true;
    record("done");
  }
};
const observer = new MutationObserver(markCompletedIfVisible);
observer.observe(document.getElementById("root"), { childList: true, subtree: true, characterData: true });

document.addEventListener("click", (event) => {
  const control = event.target?.closest?.("a,button,[role=button]");
  if (!control) return;
  const label = (control.innerText || control.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim();
  const normalized = label.toLocaleLowerCase("el-GR");

  if (/viber|whatsapp|αντιγραφή/.test(normalized)) record("share");

  if (/^(δες οδηγίες|οδηγίες)\s*:?/.test(normalized)) {
    const key = findBenefitKey(label);
    if (key) {
      activeGuide = key;
      record("o_" + key);
    }
    return;
  }

  if (control.matches("a[href]") && activeGuide) {
    try {
      if (new URL(control.href, location.href).origin !== location.origin) record("e_" + activeGuide);
    } catch {}
    return;
  }

  if ((normalized === "ναι" || normalized === "όχι") && activeGuide) {
    const nearby = control.closest("section,article,dialog,[role=dialog],div")?.innerText || "";
    if (/σε βοήθησε|ήταν χρήσιμο/i.test(nearby)) {
      const positive = normalized === "ναι";
      record(positive ? "yes" : "no");
      record((positive ? "y_" : "n_") + activeGuide);
      activeGuide = "";
    }
  }

  if (/^(δες τι δικαιούσαι|δες αποτελέσματα|δείτε αποτελέσματα|βρες τι δικαιούσαι|δείξε μου τι δικαιούμαι)$/i.test(label)) {
    if (!completionRecorded) {
      completionRecorded = true;
      record("done");
    }
  }
}, true);
