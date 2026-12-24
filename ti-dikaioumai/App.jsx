import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Accessibility, ArrowLeft, ArrowRight, Baby, Briefcase, CalendarDays, Check, CircleCheck, Clock, Copy, ExternalLink,
  FileText, GraduationCap, House, Info, Lock, MessageCircle, Pencil, Phone, RotateCcw, Search, ShieldCheck,
  Wallet, X, Zap,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* 1. ΔΕΔΟΜΕΝΑ (έλεγχος: 24 Δεκεμβρίου 2026)                           */
/* ------------------------------------------------------------------ */

// Άλλαξε και τις δύο γραμμές κάθε φορά που ελέγχεις τα στοιχεία.
const DATA_DATE = "24 Δεκεμβρίου 2026";
const CHECKED_ON = "2026-12-24";

// Στοιχεία υπευθύνου: διαβάζονται από το stoixeia.js, για να αλλάζουν χωρίς κώδικα.
const SITE = (typeof window !== "undefined" && window.SITE_INFO) || {};

const QUESTIONS = [
  {
    id: "age", short: "Ηλικία", title: "Πόσων χρονών είσαι;",
    options: [
      { id: "18-29", label: "18 έως 29" },
      { id: "30-64", label: "30 έως 64" },
      { id: "65+", label: "65 και πάνω" },
    ],
  },
  {
    id: "work", short: "Εργασία", title: "Με τι ασχολείσαι τώρα;",
    options: [
      { id: "student", label: "Φοιτητής / Φοιτήτρια" },
      { id: "employee", label: "Μισθωτός / Μισθωτή" },
      { id: "freelancer", label: "Ελεύθερος επαγγελματίας" },
      { id: "unemployed", label: "Άνεργος / Άνεργη" },
      { id: "pensioner", label: "Συνταξιούχος" },
      { id: "none", label: "Δεν εργάζομαι", hint: "Για παράδειγμα οικιακά, χωρίς κάρτα ανεργίας" },
    ],
  },
  {
    id: "family", short: "Οικογένεια", title: "Ποια είναι η οικογενειακή σου κατάσταση;",
    options: [
      { id: "single", label: "Άγαμος / Άγαμη", hint: "Επίσης διαζευγμένοι ή σε χηρεία, χωρίς παιδιά" },
      { id: "married", label: "Έγγαμος / Έγγαμη", hint: "Ή με σύμφωνο συμβίωσης, χωρίς παιδιά" },
      { id: "kids", label: "Με παιδιά", hint: "Και για μονογονεϊκές οικογένειες" },
    ],
  },
  {
    id: "kids", short: "Παιδιά", title: "Πόσα παιδιά έχεις;", when: (a) => a.family === "kids",
    help: "Μέτρα όσα είναι έως 18 χρονών, ή έως 24 αν σπουδάζουν.",
    options: [
      { id: 1, label: "1 παιδί" },
      { id: 2, label: "2 παιδιά" },
      { id: 3, label: "3 παιδιά" },
      { id: 4, label: "4 ή περισσότερα παιδιά" },
    ],
  },
  {
    id: "income", short: "Εισόδημα", title: "Πόσα βγάζει όλη η οικογένεια τον χρόνο;",
    help: "Βάλε περίπου το ποσό που γράφει το εκκαθαριστικό της εφορίας. Αν είσαι φοιτητής, μέτρα και το εισόδημα των γονιών σου.",
    options: [
      { id: "i1", label: "Έως 7.000 €", lo: 0, hi: 7000 },
      { id: "i2", label: "7.001 έως 16.000 €", lo: 7000, hi: 16000 },
      { id: "i3", label: "16.001 έως 25.000 €", lo: 16000, hi: 25000 },
      { id: "i4", label: "25.001 έως 35.000 €", lo: 25000, hi: 35000 },
      { id: "i5", label: "Πάνω από 35.000 €", lo: 35000, hi: Infinity },
    ],
  },
  {
    id: "home", short: "Κατοικία", title: "Πού μένεις;",
    options: [
      { id: "rent", label: "Σε ενοίκιο" },
      { id: "own", label: "Σε δικό μου σπίτι" },
      { id: "guest", label: "Με φιλοξενούν", hint: "Για παράδειγμα γονείς ή συγγενείς" },
    ],
  },
  {
    id: "extra", short: "Άλλα", title: "Ισχύει κάτι από αυτά;", multi: true,
    help: "Διάλεξε όσα ταιριάζουν. Η απάντηση μένει μόνο στη συσκευή σου.",
    options: [
      { id: "baby", label: "Περιμένουμε μωρό ή έχουμε νεογέννητο" },
      { id: "toddler", label: "Έχω παιδί έως 4 χρονών", when: (a) => a.family === "kids" },
      { id: "disability", label: "Υπάρχει αναπηρία στην οικογένεια" },
      { id: "nothing", label: "Τίποτα από αυτά" },
    ],
  },
];

const CATEGORIES = [
  { id: "housing", label: "Στέγαση", icon: House },
  { id: "youth", label: "Νέοι", icon: GraduationCap },
  { id: "family", label: "Οικογένεια", icon: Baby },
  { id: "work", label: "Εργασία", icon: Briefcase },
  { id: "energy", label: "Ενέργεια", icon: Zap },
  { id: "income", label: "Εισόδημα", icon: Wallet },
  { id: "disability", label: "Αναπηρία", icon: Accessibility },
  { id: "paperwork", label: "Διευκολύνσεις", icon: FileText },
];

const STATUS = {
  open: { label: "Ανοιχτό για αιτήσεις", icon: CircleCheck, cls: "bg-emerald-800 text-white", order: 0 },
  auto: { label: "Δίνεται χωρίς αίτηση", icon: Check, cls: "bg-blue-100 text-blue-950", order: 1 },
  soon: { label: "Αναμένεται σύντομα", icon: Clock, cls: "bg-yellow-200 text-stone-950", order: 2 },
  check: { label: "Δες αν είναι ανοιχτό", icon: Info, cls: "bg-yellow-200 text-stone-950", order: 3 },
  closed: { label: "Έκλεισε προς το παρόν", icon: Lock, cls: "bg-stone-200 text-stone-800", order: 4 },
};

/*
 * phases: [έως ημερομηνία, κατάσταση, προαιρετική προθεσμία]. Η κατάσταση αλλάζει μόνη της με τον χρόνο.
 *   Όταν περάσουν όλες, η κάρτα γράφει «Δες αν είναι ανοιχτό» αντί για κάτι παλιό.
 * src: πού ελέγχθηκαν τα στοιχεία.
 * rules: ποιες απαντήσεις ταιριάζουν. Ό,τι λείπει, δεν ελέγχεται.
 * rules.cap: όριο εισοδήματος ανά οικογενειακή κατάσταση, ως [σίγουρα έως, ίσως έως].
 *   Με παιδιά, το όριο υπολογίζεται από τον αριθμό τους. Το «ίσως» υπάρχει γιατί δεν ρωτάμε
 *   αν η οικογένεια είναι μονογονεϊκή. Το 4 σημαίνει «4 ή περισσότερα».
 */
const byKids = (lone, couple = lone) => (n) => [lone(n), couple(n === 4 ? 7 : n)];

const BENEFIT_DATA = [
  {
    id: "stegasi", cat: "housing", title: "Επίδομα Ενοικίου", amount: "70–210 € τον μήνα",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Χρήματα κάθε μήνα για να πληρώνεις πιο εύκολα το ενοίκιο του σπιτιού σου. Όσο περισσότερα άτομα μένετε μαζί, τόσο μεγαλύτερο είναι το ποσό.",
    who: "Για όσους νοικιάζουν το σπίτι όπου μένουν και έχουν εισόδημα έως 7.000 € (ένα άτομο), και 3.500 € παραπάνω για κάθε ακόμη μέλος. Πρέπει να ζεις μόνιμα στην Ελλάδα τα τελευταία 5 χρόνια, ή 12 αν είσαι από χώρα εκτός Ευρωπαϊκής Ένωσης.",
    docs: ["Κωδικοί Taxisnet", "Ηλεκτρονικό μισθωτήριο που ισχύει", "Τελευταία φορολογική δήλωση", "Αριθμός λογαριασμού (IBAN) στο όνομά σου", "Βεβαίωση φοίτησης, αν έχεις παιδιά στο σχολείο"],
    steps: ["Πάτησε το κουμπί στο τέλος για να ανοίξει η σελίδα στο gov.gr.", "Συνδέσου με τους κωδικούς Taxisnet.", "Έλεγξε ότι τα άτομα του σπιτιού και το μισθωτήριο είναι σωστά.", "Γράψε το IBAN σου και πάτησε υποβολή. Η έγκριση ισχύει 6 μήνες και μετά κάνεις νέα αίτηση."],
    tip: "Αν δυσκολεύεσαι με τον υπολογιστή, κάνουν την αίτηση μαζί σου στο Κέντρο Κοινότητας του δήμου σου.",
    url: "https://www.gov.gr/el/services/1002207/epidoma-stegases",
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Επίδομα_Στέγασης"],
    rules: { home: ["rent"], cap: { single: [7000, 7000], married: [10500, 10500], kids: byKids((n) => Math.min(21000, 10500 + 3500 * n)) } },
  },
  {
    id: "epistrofi", cat: "housing", title: "Επιστροφή Ενοικίου", amount: "Έως 800 €",
    amountNote: "+50 € για κάθε παιδί", status: "auto", deadline: "Κάθε Νοέμβριο",
    what: "Το κράτος σου επιστρέφει ένα ενοίκιο τον χρόνο. Μπαίνει μόνο του στον λογαριασμό σου, αρκεί να έχεις δηλώσει το ενοίκιο στην εφορία.",
    who: "Για ενοικιαστές με οικογενειακό εισόδημα έως 25.000 € (άγαμοι) ή 35.000 € (έγγαμοι), και 5.000 € παραπάνω για κάθε παιδί.",
    docs: ["Φορολογική δήλωση με συμπληρωμένο το ενοίκιο που πληρώνεις", "Ηλεκτρονικό μισθωτήριο", "IBAN δηλωμένο στο myAADE", "Αποδείξεις ότι πληρώνεις το ενοίκιο μέσω τράπεζας"],
    steps: ["Όταν κάνεις τη φορολογική σου δήλωση, γράψε πόσο ενοίκιο πλήρωσες και τα στοιχεία του σπιτιού.", "Μπες στο myAADE και έλεγξε ότι το IBAN σου είναι σωστό.", "Πλήρωνε το ενοίκιο μέσω τράπεζας και όχι με μετρητά.", "Τον Νοέμβριο δες αν μπήκαν τα χρήματα."],
    tip: "Αν ξέχασες να δηλώσεις το ενοίκιο, μπορείς να διορθώσεις τη δήλωση. Ρώτα τον λογιστή σου ή την εφορία.",
    url: "https://myaade.gov.gr",
    src: ["Οδηγός του Πολίτη", "https://www.odigostoupoliti.eu/epistrofi-enoikiou-2026-choris-aitisi-poia-einai-ta-posa-oi-neoi-dikaiouchoi-kai-pote-plironetai/"],
    rules: { home: ["rent"], cap: { single: [25000, 25000], married: [35000, 35000], kids: byKids((n) => 34000 + 5000 * n, (n) => 35000 + 5000 * n) } },
  },
  {
    id: "foititiko", cat: "youth", title: "Φοιτητικό Στεγαστικό Επίδομα", amount: "1.500–2.500 €",
    amountNote: "μία φορά για κάθε έτος σπουδών", status: "soon", deadline: "Συνήθως 1 έως 30 Ιουνίου",
    what: "Βοήθεια για το ενοίκιο όσων σπουδάζουν μακριά από το σπίτι τους. Το ποσό εξαρτάται από την πόλη και από το αν συγκατοικείς.",
    who: "Για φοιτητές που νοικιάζουν σε άλλη πόλη από αυτήν όπου μένουν οι γονείς τους. Το οικογενειακό εισόδημα πρέπει να είναι έως 30.000 €, και 3.000 € παραπάνω για κάθε παιδί μετά το πρώτο.",
    note: "Μόνο αν σπουδάζεις σε άλλη πόλη",
    docs: ["Κωδικοί Taxisnet", "Μισθωτήριο για τουλάχιστον 6 μήνες", "Ακαδημαϊκή ταυτότητα (πάσο)", "Φορολογική δήλωση της οικογένειας", "IBAN"],
    steps: ["Περίμενε να ανακοινώσει το Υπουργείο Παιδείας ότι άνοιξαν οι αιτήσεις.", "Μπες στην ιστοσελίδα του στεγαστικού επιδόματος με κωδικούς Taxisnet.", "Συμπλήρωσε τα στοιχεία της σχολής και του σπιτιού.", "Κάνε οριστική υποβολή και αποθήκευσε την αίτηση."],
    tip: "Από το δεύτερο έτος και μετά, πρέπει να έχεις περάσει τουλάχιστον τα μισά μαθήματα της προηγούμενης χρονιάς.",
    url: "https://stegastiko.minedu.gov.gr",
    phases: [["2027-05-31", "soon"]],
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Στεγαστικό_επίδομα_σε_φοιτητές"],
    rules: { work: ["student"], home: ["rent"], cap: { single: [30000, 36000], married: [30000, 36000], kids: () => [30000, 40000] } },
  },
  {
    id: "youthpass", cat: "youth", title: "Youth Pass", amount: "150 € τον χρόνο",
    status: "soon", deadline: "Κάθε χρόνο, 1 Απριλίου έως 15 Μαΐου",
    what: "Μια ψηφιακή κάρτα με χρήματα για ταξίδια, σινεμά, θέατρα, βιβλία και γυμναστήριο. Τη χρησιμοποιείς από το κινητό σου, όπως μια κανονική κάρτα.",
    who: "Για νέους που έχουν κλείσει τα 18 ή τα 19 μέχρι το τέλος της προηγούμενης χρονιάς. Δεν παίζει ρόλο το εισόδημα.",
    note: "Μόνο αν είσαι 18 ή 19 χρονών",
    docs: ["Κωδικοί Taxisnet στο δικό σου όνομα", "Κινητό και email", "Εγγραφή στο Εθνικό Μητρώο Επικοινωνίας"],
    steps: ["Αν δεν έχεις κωδικούς Taxisnet, βγάλ' τους από τώρα.", "Όταν ανοίξει η πλατφόρμα, μπες στο vouchers.gov.gr.", "Διάλεξε την τράπεζα που θα εκδώσει την κάρτα. Δεν χρειάζεται να είσαι πελάτης της.", "Πρόσθεσε την κάρτα στο κινητό σου μόλις εγκριθεί."],
    tip: "Η αίτηση γίνεται μία φορά. Τη δεύτερη χρονιά τα χρήματα μπαίνουν μόνα τους.",
    url: "https://vouchers.gov.gr",
    phases: [["2027-03-31", "soon"], ["2027-05-15", "open"], ["2028-03-31", "closed"]],
    src: ["Taxheaven, ανακοίνωση υπουργείου", "https://www.taxheaven.gr/news/73242/xekinhsan-oi-aithseis-gia-to-youth-pass-2026"],
    rules: { age: ["18-29"] },
  },
  {
    id: "paidi", cat: "family", title: "Επίδομα Παιδιού (Α21)", amount: "28–140 € τον μήνα",
    amountNote: "για κάθε παιδί", status: "open", deadline: "Έως 15 Ιανουαρίου 2027 για τα χρήματα του 2026",
    what: "Χρήματα για κάθε παιδί που μεγαλώνεις, που μπαίνουν στον λογαριασμό κάθε δύο μήνες. Το ποσό αλλάζει ανάλογα με το εισόδημα και το πόσα παιδιά έχεις.",
    who: "Για οικογένειες με παιδιά έως 18 χρονών, ή έως 24 αν σπουδάζουν. Το όριο εισοδήματος ανεβαίνει με κάθε παιδί. Πρέπει να ζεις μόνιμα στην Ελλάδα τα τελευταία 5 χρόνια, ή 12 αν είσαι από χώρα εκτός Ευρωπαϊκής Ένωσης.",
    docs: ["Κωδικοί Taxisnet", "Τελευταία φορολογική δήλωση", "ΑΜΚΑ των παιδιών", "Όνομα σχολείου, τάξη και αριθμός μητρώου του μαθητή", "IBAN"],
    steps: ["Κάνε πρώτα τη φορολογική σου δήλωση.", "Πάτησε το κουμπί στο τέλος και μπες στην πλατφόρμα Α21 με κωδικούς Taxisnet.", "Έλεγξε τα στοιχεία των παιδιών και του σχολείου τους.", "Κάνε οριστική υποβολή. Η προσωρινή αποθήκευση δεν αρκεί."],
    tip: "Χρειάζεται νέα αίτηση κάθε χρόνο. Οι αιτήσεις της νέας χρονιάς ανοίγουν συνήθως μεταξύ τέλους Φεβρουαρίου και αρχών Μαρτίου.",
    url: "https://www.gov.gr/el/services/1002214/epidoma-paidiou",
    phases: [["2027-01-15", "open"], ["2027-02-25", "soon", "Νέες αιτήσεις από τέλη Φεβρουαρίου"], ["9999-12-31", "check", "Νέα αίτηση κάθε χρόνο"]],
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Επίδομα_παιδιού"],
    rules: { family: ["kids"], cap: { kids: byKids((n) => 15000 * (1.25 + 0.25 * n), (n) => 15000 * (1.5 + 0.25 * n)) } },
  },
  {
    id: "gennisi", cat: "family", title: "Επίδομα Γέννησης", amount: "2.400 € και πάνω",
    amountNote: "ανάλογα με το πόσα παιδιά έχεις", status: "open", deadline: "Έως 3 μήνες μετά τη γέννα",
    what: "Χρήματα που παίρνει η μητέρα για κάθε παιδί που γεννιέται, σε δύο δόσεις. Είναι 2.400 € για το πρώτο, 2.700 € για το δεύτερο, 3.000 € για το τρίτο, 4.500 € για το τέταρτο και 1.000 € παραπάνω για κάθε επόμενο.",
    who: "Για σχεδόν όλες τις οικογένειες, γιατί το όριο εισοδήματος είναι ψηλό.",
    docs: ["Κωδικοί Taxisnet της μητέρας", "ΑΜΚΑ του μωρού", "IBAN στο όνομα της μητέρας", "Τελευταία φορολογική δήλωση"],
    steps: ["Δήλωσε τη γέννηση στο ληξιαρχείο. Γίνεται και από το μαιευτήριο.", "Πες ότι θέλεις και το επίδομα την ώρα που κάνεις τη δήλωση.", "Αν δεν το ζήτησες τότε, κάνε την αίτηση από το gov.gr μέσα σε τρεις μήνες.", "Έλεγξε ότι το IBAN είναι σωστό."],
    url: "https://www.gov.gr/el/services/1001453/epidoma-genneses",
    tip: "Αν απέκτησες τέταρτο ή επόμενο παιδί μέσα στο 2026 με το παλιό ποσό, η διαφορά πληρώνεται χωρίς νέα αίτηση.",
    src: ["Workenter, νόμος 5355/2026", "https://workenter.gr/epidoma-gennisis-2026-pote-plironontai-ta-anadromika-tou-opeka-1015629"],
    rules: { extra: ["baby"], cap: { single: [60000, 60000], married: [70000, 70000], kids: byKids((n) => 40000 * (1.25 + 0.25 * n), (n) => 40000 * (1.5 + 0.25 * n)) } },
  },
  {
    id: "voucher", cat: "work", title: "Voucher Κατάρτισης ΔΥΠΑ", amount: "5 € για κάθε ώρα μαθήματος",
    status: "check", deadline: "Κάθε πρόγραμμα έχει δική του ημερομηνία",
    what: "Παρακολουθείς ένα δωρεάν σεμινάριο, συνήθως από το σπίτι, και πληρώνεσαι όταν το τελειώσεις. Στο τέλος δίνεις εξετάσεις και παίρνεις πιστοποιητικό.",
    who: "Για ανέργους με κάρτα ανεργίας και, σε κάποιους κύκλους, για εργαζομένους.",
    docs: ["Κωδικοί Taxisnet", "Κάρτα ανεργίας σε ισχύ ή στοιχεία της δουλειάς σου", "Τίτλος σπουδών", "IBAN"],
    steps: ["Δες στο voucher.gov.gr ποια προγράμματα είναι ανοιχτά.", "Κάνε αίτηση για να μπεις στη λίστα και κράτα τον κωδικό σου.", "Διάλεξε σεμινάριο και κέντρο κατάρτισης.", "Ολοκλήρωσε τα μαθήματα και δώσε τις εξετάσεις για να πληρωθείς."],
    tip: "Στα προγράμματα του 2026 το ποσό ήταν από 400 έως 2.000 €, ανάλογα με τις ώρες. Δεν πληρώνεις ποτέ εσύ για να μπεις. Αν σου ζητήσουν χρήματα, μην προχωρήσεις.",
    url: "https://www.voucher.gov.gr",
    src: ["Alfavita, ανακοίνωση ΔΥΠΑ", "https://www.alfavita.gr/oikonomia/571144_dypa-min-hasete-voucher-eos-2000-eyro-ti-na-kanete-mehri-tis-13-dekembrioy"],
    rules: { age: ["18-29", "30-64"], work: ["unemployed", "employee"] },
  },
  {
    id: "anergia", cat: "work", title: "Επίδομα Ανεργίας", amount: "Έως 565 € τον μήνα",
    status: "open", deadline: "Έως 60 ημέρες από την απόλυση",
    what: "Μηνιαία βοήθεια όταν χάσεις τη δουλειά σου, μέχρι να βρεις την επόμενη. Κρατάει από 5 έως 12 μήνες, ανάλογα με το πόσο καιρό δούλευες.",
    who: "Για όσους απολύθηκαν ή τελείωσε η σύμβασή τους και έχουν αρκετά ένσημα. Αν παραιτήθηκες μόνος σου, συνήθως δεν το δικαιούσαι.",
    note: "Μόνο αν σταμάτησες πρόσφατα τη δουλειά",
    docs: ["Κωδικοί Taxisnet", "Έγγραφο απόλυσης ή λήξης σύμβασης", "ΑΜΚΑ", "Στοιχεία διεύθυνσης, όπως ένας λογαριασμός ρεύματος", "IBAN"],
    steps: ["Κάνε πρώτα εγγραφή στο μητρώο ανέργων της ΔΥΠΑ και βγάλε κάρτα ανεργίας.", "Στο gov.gr γράψε στην αναζήτηση «τακτική επιδότηση ανεργίας».", "Συμπλήρωσε την αίτηση μέσα σε 60 ημέρες. Αν περάσουν, χάνεις το δικαίωμα.", "Δήλωνε παρουσία στη ΔΥΠΑ όποτε σου ζητηθεί, για να μη διακοπεί."],
    url: "https://mitos.gov.gr/index.php/ΔΔ:Τακτική_Επιδότηση_Ανεργίας",
    infoOnly: true,
    amountNote: "για 5 έως 12 μήνες",
    src: ["Taxheaven και Μίτος", "https://www.taxheaven.gr/circulars/7927/arora-epidoma-anergias-proypooeseis-posa-diarkeia-epidothshs"],
    rules: { age: ["18-29", "30-64"], work: ["unemployed"] },
  },
  {
    id: "tourismos", cat: "work", title: "Κοινωνικός Τουρισμός", amount: "Έως 6 νύχτες διακοπών",
    amountNote: "και περισσότερες σε ορισμένες περιοχές", status: "closed", deadline: "Νέες αιτήσεις την άνοιξη του 2027",
    what: "Κάνεις διακοπές σε ξενοδοχείο και το κράτος πληρώνει μεγάλο μέρος της διαμονής. Εσύ δίνεις μόνο ένα μικρό ποσό.",
    who: "Για εργαζομένους με ένσημα και για ανέργους με κάρτα. Αν οι αιτήσεις είναι πολλές, προηγούνται όσοι έχουν χαμηλότερο εισόδημα και παιδιά.",
    docs: ["Κωδικοί Taxisnet", "Τελευταία φορολογική δήλωση", "ΑΜΚΑ για εσένα και τα μέλη της οικογένειας", "Κάρτα ανεργίας, αν είσαι άνεργος"],
    steps: ["Κάνε αίτηση στο gov.gr όταν ανοίξει. Οι πρώτες ημέρες πάνε με το τελευταίο ψηφίο του ΑΦΜ.", "Περίμενε τα αποτελέσματα της ΔΥΠΑ.", "Διάλεξε ξενοδοχείο από τη λίστα της ΔΥΠΑ και κλείσε απευθείας με αυτό.", "Δείξε τον αριθμό του voucher όταν φτάσεις."],
    tip: "Αν έκανες αίτηση και εγκρίθηκες την άνοιξη του 2026, το voucher σου ισχύει ακόμη.",
    url: "https://www.gov.gr/el/services/1001336/koinonikos-tourismos",
    phases: [["2027-03-31", "closed"]],
    src: ["gov.gr", "https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/koinonikos-tourismos"],
    rules: { work: ["employee", "unemployed"] },
  },
  {
    id: "thermansi", cat: "energy", title: "Επίδομα Θέρμανσης", amount: "100–1.560 €",
    amountNote: "ανάλογα με την περιοχή και το καύσιμο", status: "closed", deadline: "Έληξε στις 4 Δεκεμβρίου 2026",
    what: "Βοήθεια για να ζεσταίνεις το σπίτι σου τον χειμώνα, με πετρέλαιο, αέριο, ρεύμα, ξύλα ή πέλετ. Σε πιο κρύες περιοχές παίρνεις περισσότερα.",
    who: "Για εισόδημα έως 16.000 € (άγαμοι) ή 24.000 € (έγγαμοι), και 5.000 € παραπάνω για κάθε παιδί.",
    docs: ["Κωδικοί Taxisnet", "Αριθμός παροχής ρεύματος", "Τιμολόγια ή αποδείξεις για αέριο, ξύλα ή πέλετ", "IBAN δηλωμένο στο myAADE"],
    steps: ["Μπες στο myAADE και άνοιξε την εφαρμογή «myΘέρμανση».", "Συμπλήρωσε τα στοιχεία του σπιτιού και το είδος θέρμανσης.", "Κάνε οριστική υποβολή μέσα στην προθεσμία.", "Πρόσθεσε τις αποδείξεις όσο αγοράζεις καύσιμα."],
    tip: "Έκανες ήδη αίτηση; Για ξύλα και πέλετ πρέπει να περάσεις τις αποδείξεις έως τις 29 Απριλίου 2027.",
    url: "https://myaade.gov.gr",
    phases: [["2027-10-31", "closed"]],
    src: ["TaxRevenue, με βάση την απόφαση Α.1230/2026", "https://taxrevenue.gr/epidoma-thermansis-2026-2027-dikaiouxoi-kritiria/"],
    rules: { home: ["rent", "own"], cap: { single: [16000, 16000], married: [24000, 24000], kids: byKids((n) => 24000 + 5000 * n) } },
  },
  {
    id: "kot", cat: "energy", title: "Φθηνότερο Ρεύμα (Κοινωνικό Τιμολόγιο)", amount: "Έκπτωση σε κάθε λογαριασμό",
    status: "open", deadline: "Όλο τον χρόνο, με ανανέωση κάθε καλοκαίρι",
    what: "Πληρώνεις λιγότερα για το ρεύμα του σπιτιού όπου μένεις. Η έκπτωση φαίνεται απευθείας στον λογαριασμό σου.",
    who: "Για εισόδημα έως 9.000 € (ένα άτομο), 13.500 € (ζευγάρι) ή 18.000 € (ζευγάρι με δύο παιδιά). Υπάρχει και όριο στο πόσο ρεύμα καις.",
    docs: ["Κωδικοί Taxisnet", "Αριθμός παροχής ρεύματος (τον γράφει ο λογαριασμός)", "Λογαριασμός ρεύματος στο όνομά σου ή του συζύγου σου", "Τελευταία φορολογική δήλωση"],
    steps: ["Πάρε έναν πρόσφατο λογαριασμό ρεύματος και βρες τον αριθμό παροχής.", "Μπες στη σελίδα της ΗΔΙΚΑ με κωδικούς Taxisnet.", "Δώσε την άδεια να ελεγχθούν τα στοιχεία σου.", "Γράψε τον αριθμό παροχής και υπόβαλε την αίτηση."],
    url: "https://www.idika.gr/kot",
    src: ["Selectra, κριτήρια 2026", "https://selectra.gr/energeia/energeia-epidomata/kot"],
    rules: { home: ["rent", "own"], cap: { single: [9000, 9000], married: [13500, 13500], kids: byKids((n) => [13500, 15750, 18000, 24750][n - 1], (n) => [15750, 18000, 24750, 27000][n - 1] || 31500) } },
  },
  {
    id: "eee", cat: "income", title: "Ελάχιστο Εγγυημένο Εισόδημα", amount: "Έως 216 € τον μήνα",
    amountNote: "για ένα άτομο, +108 € για κάθε ενήλικο και +54 € για κάθε παιδί", status: "open", deadline: "Όλο τον χρόνο",
    what: "Μηνιαία βοήθεια για όσους έχουν πολύ μικρό ή καθόλου εισόδημα. Μαζί με τα χρήματα μπορεί να πάρεις βοήθεια για φάρμακα και για να βρεις δουλειά.",
    who: "Για νοικοκυριά που ζουν με πολύ λίγα χρήματα. Μετράει τι έβγαλες τους τελευταίους έξι μήνες.",
    docs: ["Κωδικοί Taxisnet", "ΑΜΚΑ για όλα τα άτομα του σπιτιού", "Μισθωτήριο ή λογαριασμός ρεύματος", "Κάρτα ανεργίας, αν δεν δουλεύεις", "IBAN"],
    steps: ["Πάτησε το κουμπί στο τέλος για να ανοίξει η σελίδα στο gov.gr.", "Συνδέσου με Taxisnet και δήλωσε ποιοι μένετε μαζί.", "Έλεγξε τα εισοδήματα που εμφανίζονται και υπόβαλε.", "Αν εγκριθείς, κάνε νέα αίτηση όταν λήξει η έγκριση."],
    tip: "Στο Κέντρο Κοινότητας του δήμου σου συμπληρώνουν την αίτηση μαζί σου, δωρεάν.",
    url: "https://www.gov.gr/org/opeka/epidomata/elakhisto-egguemeno-eisodema",
    src: ["TaxRevenue, ποσά Δεκεμβρίου 2026", "https://taxrevenue.gr/elaxisto-engyimeno-eisodima-dekemvrios-2026/"],
    rules: { cap: { single: [0, 2600], married: [0, 3900], kids: byKids(() => 0, (n) => 12 * (324 + 54 * n)) } },
  },
  {
    id: "syntaxi400", cat: "income", title: "Ετήσια Ενίσχυση Συνταξιούχων", amount: "400 €",
    amountNote: "μία φορά τον χρόνο", status: "auto", deadline: "Κάθε Νοέμβριο",
    what: "Χρήματα που μπαίνουν κάθε Νοέμβριο στους συνταξιούχους, χωρίς να κάνουν αίτηση. Μπαίνουν στον ίδιο λογαριασμό με τη σύνταξη.",
    who: "Για συνταξιούχους που έχουν κλείσει τα 65 έως το τέλος της προηγούμενης χρονιάς, χωρίς όριο εισοδήματος. Παίρνουν επίσης άτομα με αναπηρία, ανασφάλιστοι υπερήλικες και όσοι είναι πάνω από 60 και έχουν μόνο σύνταξη χηρείας.",
    docs: ["Δεν χρειάζονται δικαιολογητικά", "Έλεγξε μόνο ότι ο λογαριασμός όπου παίρνεις τη σύνταξη ισχύει"],
    steps: ["Δες τον τραπεζικό σου λογαριασμό στο τέλος Νοεμβρίου.", "Αν δεν μπήκαν τα χρήματα, τηλεφώνησε στον ΕΦΚΑ στο 1555.", "Έχε μαζί σου τον ΑΜΚΑ σου."],
    tip: "Κανείς δεν θα σου τηλεφωνήσει για να ζητήσει κωδικούς. Αν συμβεί, κλείσε το τηλέφωνο.",
    url: "https://www.efka.gov.gr",
    src: ["Οδηγός του Πολίτη", "https://www.odigostoupoliti.eu/pote-plironetai-epidoma-400-evro-se-syntaksiouchous-amea-anasfalistous-yperilikes-kai-poioi-eksairountai/amp/"],
    rules: { age: ["65+"], work: ["pensioner"] },
  },
  {
    id: "mitrotita", cat: "family", title: "Επίδομα Μητρότητας για Εργαζόμενες", amount: "920 € τον μήνα",
    amountNote: "για έως 9 μήνες", status: "open", deadline: "Έως 60 ημέρες μετά τη λήξη της άδειας λοχείας",
    what: "Όταν τελειώσει η άδεια της γέννας, μπορείς να μείνεις με το μωρό έως 9 μήνες ακόμη και να πληρώνεσαι από τη ΔΥΠΑ. Το ποσό είναι ίσο με τον κατώτατο μισθό.",
    who: "Για μητέρες που δουλεύουν ως μισθωτές στον ιδιωτικό τομέα και είναι ασφαλισμένες στον ΕΦΚΑ.",
    docs: ["Κωδικοί Taxisnet", "Απόφαση του ΕΦΚΑ για το επίδομα κυοφορίας και λοχείας", "Στοιχεία του εργοδότη σου", "IBAN στο όνομά σου"],
    steps: ["Πάρε πρώτα το επίδομα κυοφορίας και λοχείας από τον ΕΦΚΑ.", "Πες στον εργοδότη σου ότι θα πάρεις την ειδική άδεια μητρότητας.", "Πάτησε το κουμπί στο τέλος και κάνε την αίτηση στο gov.gr.", "Κάν' το μέσα στην προθεσμία, γιατί μετά χάνεις το δικαίωμα."],
    tip: "Μπορείς να δώσεις έως 7 από τους μήνες στον πατέρα, αν δουλεύει κι εκείνος ως μισθωτός.",
    url: "https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/eidike-adeia-prostasias-metrotetas",
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Ειδική_Παροχή_Προστασίας_Μητρότητας"],
    rules: { extra: ["baby"], work: ["employee"] },
  },
  {
    id: "mitrotita-e", cat: "family", title: "Επίδομα Μητρότητας για Ελεύθερες Επαγγελματίες", amount: "920 € τον μήνα",
    amountNote: "για 9 μήνες", status: "open", deadline: "Έως 2 μήνες αφού πληρωθείς το επίδομα λοχείας",
    what: "Χρήματα κάθε μήνα μετά τη γέννα, ακόμη κι αν έχεις δική σου δουλειά. Το ποσό είναι ίσο με τον κατώτατο μισθό και το πληρώνει η ΔΥΠΑ.",
    who: "Για ελεύθερες επαγγελματίες, αυτοαπασχολούμενες και αγρότισσες που δεν χρωστούν εισφορές στον ΕΦΚΑ, ή τις έχουν ρυθμίσει.",
    docs: ["Κωδικοί Taxisnet", "Ασφαλιστική ενημερότητα από τον ΕΦΚΑ", "Απόφαση του ΕΦΚΑ για το επίδομα κυοφορίας και λοχείας", "IBAN στο όνομά σου"],
    steps: ["Πάρε πρώτα το επίδομα κυοφορίας και λοχείας από τον ΕΦΚΑ.", "Έλεγξε ότι δεν έχεις απλήρωτες εισφορές.", "Πάτησε το κουμπί στο τέλος και κάνε την αίτηση στο gov.gr.", "Μείνε ασφαλιστικά ενήμερη και τους 9 μήνες."],
    url: "https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/eidike-parokhe-prostasias-tes-metrotetas-gia-eleutheres-epaggelmaties-autoapaskholoumenes-kai-agrotisses",
    src: ["CNN Greece, ανακοίνωση ΔΥΠΑ", "https://www.cnn.gr/oikonomia/chrima/story/415399/epidoma-mitrotitas-anoikse-i-platforma-poies-miteres-dikaioyntai-anadromika"],
    rules: { extra: ["baby"], work: ["freelancer"] },
  },
  {
    id: "paidikoi", cat: "family", title: "Voucher Παιδικού Σταθμού", amount: "2.396–3.563 € τον χρόνο",
    amountNote: "πληρώνονται στον σταθμό", status: "closed", deadline: "Νέες αιτήσεις συνήθως τον Ιούλιο",
    what: "Το κράτος πληρώνει τον παιδικό σταθμό για το μωρό ή το νήπιό σου. Εσύ διαλέγεις σταθμό από τη λίστα του προγράμματος.",
    who: "Για παιδιά από 2 μηνών έως 4 ετών. Με έως δύο παιδιά, το εισόδημα πρέπει να είναι έως 37.000 €. Με τρία ή περισσότερα δεν υπάρχει όριο για το μειωμένο ποσό.",
    docs: ["Κωδικοί Taxisnet", "Φορολογική δήλωση και των δύο γονέων", "ΑΜΚΑ του παιδιού", "Βεβαίωση αναπηρίας, αν υπάρχει"],
    steps: ["Από τον Ιούνιο, βλέπε στο eetaa.gr αν άνοιξαν οι αιτήσεις.", "Κάνε την αίτηση στις ημέρες που αντιστοιχούν στο ΑΦΜ σου.", "Περίμενε τα αποτελέσματα και κράτα τον κωδικό σου.", "Κάνε εγγραφή σε σταθμό που συμμετέχει."],
    tip: "Για μεγαλύτερα παιδιά υπάρχει παρόμοιο voucher για κέντρα δημιουργικής απασχόλησης (ΚΔΑΠ).",
    url: "https://www.eetaa.gr",
    phases: [["2027-06-30", "closed"]],
    src: ["ESPA Epidotoumena, Β΄ πρόσκληση 2026-2027", "https://espa-epidotoumena.gr/paidikoi-stathmoi-vouchers-2026-2027-nea-eisodimatika-oria/"],
    rules: { extra: ["toddler"], cap: { kids: (n) => (n <= 2 ? [37000, 37000] : [Infinity, Infinity]) } },
  },
  {
    id: "makroxronia", cat: "work", title: "Επίδομα Μακροχρόνια Ανέργων", amount: "200 € τον μήνα",
    amountNote: "για έως 12 μήνες", status: "open", deadline: "Έως 2 μήνες αφού τελειώσει το επίδομα ανεργίας",
    what: "Συνέχεια της βοήθειας για όσους πήραν επίδομα ανεργίας 12 μήνες και δεν βρήκαν ακόμη δουλειά. Σταματά αν πιάσεις δουλειά.",
    who: "Για ανέργους από 20 έως 66 ετών με οικογενειακό εισόδημα έως 10.000 €, και 586 € παραπάνω για κάθε ανήλικο παιδί.",
    note: "Μόνο αν πήρες ήδη 12 μήνες επίδομα ανεργίας",
    docs: ["Κωδικοί Taxisnet", "Κάρτα ανεργίας σε ισχύ", "Τελευταίο εκκαθαριστικό της εφορίας", "Πιστοποιητικό οικογενειακής κατάστασης, αν έχεις παιδιά", "IBAN"],
    steps: ["Κράτα την κάρτα ανεργίας ενεργή χωρίς διακοπή.", "Μόλις τελειώσουν οι 12 μήνες, πάτησε το κουμπί στο τέλος.", "Συνδέσου με Taxisnet και υπόβαλε την αίτηση.", "Μην αργήσεις, γιατί μετά τους 2 μήνες χάνεται το δικαίωμα."],
    url: "https://www.gov.gr/el/services/1001273/epidoma-makrokhronion-anergon",
    src: ["gov.gr και ΚΕΠΕΑ/ΓΣΕΕ", "https://www.kepea.gr/article.php?id=2244"],
    rules: { work: ["unemployed"], cap: { single: [10000, 10000], married: [10000, 10000], kids: byKids((n) => 10000 + 586 * n) } },
  },
  {
    id: "anapiria", cat: "disability", title: "Αναπηρικά Επιδόματα", amount: "Από 338 € τον μήνα",
    amountNote: "ανάλογα με την πάθηση", status: "open", deadline: "Όλο τον χρόνο",
    what: "Μηνιαία βοήθεια για άτομα με σοβαρή αναπηρία, μικρά ή μεγάλα. Στις περισσότερες περιπτώσεις δεν παίζει ρόλο το εισόδημα.",
    who: "Συνήθως για αναπηρία 67% και πάνω, ή από 50% για ορισμένες παθήσεις. Δεν δίνεται αν παίρνεις ήδη παρόμοια παροχή από τον ΕΦΚΑ.",
    docs: ["Απόφαση ΚΕΠΑ για το ποσοστό αναπηρίας", "Ταυτότητα ή διαβατήριο", "ΑΜΚΑ και ΑΦΜ", "IBAN"],
    steps: ["Αν δεν έχεις ποσοστό αναπηρίας, κάνε πρώτα αίτηση στο ΚΕΠΑ, από το epan.gov.gr ή στο ΚΕΠ.", "Κλείσε ραντεβού στο Κέντρο Κοινότητας του δήμου σου.", "Πήγαινε με την απόφαση του ΚΕΠΑ. Η αίτηση γίνεται εκεί μαζί με τον υπάλληλο.", "Κράτα τον αριθμό της αίτησης. Η απάντηση μπορεί να πάρει μήνες."],
    tip: "Ζήτησε από το Κέντρο Κοινότητας να σου πει και ποιες άλλες διευκολύνσεις έχεις. Όσοι παίρνουν αναπηρικό επίδομα, παίρνουν και 400 € κάθε Νοέμβριο χωρίς αίτηση.",
    infoOnly: true,
    url: "https://mitos.gov.gr/index.php/ΔΔ:Χορήγηση_οικονομικής_ενίσχυσης_ατόμων_με_βαριά_αναπηρία",
    src: ["Εργασιόδρομιο, οδηγός ΟΠΕΚΑ", "https://ergasiodromio.gr/opeka-oles-oi-proypotheseis-ta-eisodimatika-kritiria-kai-ta-dikaiologitika-gia-ta-epidomata-stegasis-gennisis-kai-anapirias/"],
    rules: { extra: ["disability"] },
  },
  {
    id: "anasfalistoi", cat: "income", title: "Σύνταξη Ανασφάλιστων Υπερηλίκων", amount: "Έως 418,95 € τον μήνα",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Μηνιαία βοήθεια για ηλικιωμένους που δεν έχουν ένσημα για σύνταξη. Όποιος παίρνει πολύ μικρή σύνταξη μπορεί να πάρει τη διαφορά.",
    who: "Από 67 ετών, με εισόδημα έως 4.320 € τον χρόνο (ένα άτομο) ή 8.640 € (ζευγάρι) και ακίνητα έως 90.000 €. Πρέπει να ζεις μόνιμα στην Ελλάδα τουλάχιστον 15 χρόνια.",
    note: "Μόνο αν είσαι 67 και πάνω",
    docs: ["Ταυτότητα ή διαβατήριο", "ΑΜΚΑ και ΑΦΜ", "Πιστοποιητικό οικογενειακής κατάστασης", "Στοιχεία εισοδήματος και ακινήτων", "IBAN στο όνομά σου"],
    steps: ["Τηλεφώνησε στον δήμο σου και ζήτησε το Κέντρο Κοινότητας.", "Ρώτα ποια χαρτιά χρειάζονται για τη δική σου περίπτωση.", "Πήγαινε στο ραντεβού. Η αίτηση γίνεται εκεί.", "Κράτα αντίγραφο και τον αριθμό της αίτησης."],
    tip: "Η αίτηση δεν γίνεται από το σπίτι. Αν δεν μπορείς να μετακινηθείς, ρώτα αν μπορεί να πάει κάποιος με εξουσιοδότηση.",
    infoOnly: true, url: "https://opeka.gr",
    src: ["Business Voice, προϋποθέσεις ΟΠΕΚΑ", "https://businessvoice.gr/slider-posts/990476/pos-tha-vgalete-syntaxi-choris-ensima-kai-i-pagida-tis-akinitis-periousias/"],
    rules: { age: ["65+"], work: ["none", "unemployed", "freelancer"], cap: { single: [4320, 4320], married: [8640, 8640], kids: [4320, 8640] } },
  },
  {
    id: "karta", cat: "paperwork", title: "Ψηφιακή Κάρτα Ανεργίας", amount: "Δωρεάν λεωφορεία και εκπτώσεις",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Βγάζεις και ανανεώνεις την κάρτα ανεργίας από το κινητό, χωρίς να πας στη ΔΥΠΑ. Με αυτήν μπορείς να ζητήσεις δωρεάν μετακινήσεις σε Αθήνα και Θεσσαλονίκη, και άλλες παροχές.",
    who: "Για όποιον δεν δουλεύει και ψάχνει δουλειά.",
    docs: ["Κωδικοί Taxisnet ή κωδικοί ΔΥΠΑ", "Ταυτότητα ή διαβατήριο"],
    steps: ["Πάτησε το κουμπί στο τέλος για να ανοίξει η σελίδα στο gov.gr.", "Κάνε εγγραφή με τους κωδικούς Taxisnet.", "Αποθήκευσε την κάρτα στο κινητό με την εφαρμογή Gov.gr Wallet.", "Ανανέωσέ την κάθε 3 μήνες, τις τελευταίες 20 ημέρες πριν λήξει."],
    url: "https://www.gov.gr/el/services/1001283/ekdose-deltiou-anergias",
    tip: "Η κάρτα δεν φέρνει μόνη της το επίδομα ανεργίας. Θέλει ξεχωριστή αίτηση μέσα σε 60 ημέρες από την απόλυση.",
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Έκδοση_δελτίου_ανεργίας"],
    rules: { work: ["unemployed"] },
  },
  {
    id: "exousiodotisi", cat: "paperwork", title: "Εξουσιοδότηση Χωρίς Ουρά", amount: "Δωρεάν, σε 10 λεπτά",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Δίνεις σε κάποιον δικό σου την άδεια να κάνει μια δουλειά για σένα, χωρίς να πας στο ΚΕΠ. Το έγγραφο βγαίνει αμέσως και ισχύει σαν να είχε σφραγίδα.",
    who: "Για όλους. Βοηθά πολύ όσους δυσκολεύονται να μετακινηθούν.",
    docs: ["Κωδικοί Taxisnet ή κωδικοί της τράπεζάς σου", "Κινητό, για τον κωδικό επιβεβαίωσης", "Ονοματεπώνυμο και ΑΦΜ του ανθρώπου που εξουσιοδοτείς"],
    steps: ["Πάτησε το κουμπί στο τέλος για να ανοίξει η υπηρεσία στο gov.gr.", "Συνδέσου με Taxisnet ή με τους κωδικούς της τράπεζάς σου.", "Γράψε ποιον εξουσιοδοτείς και για ποια δουλειά.", "Βάλε τον κωδικό που θα έρθει στο κινητό και κατέβασε το έγγραφο."],
    url: "https://www.gov.gr/org/grnet/ellenes-tou-exoterikou/ekdose-exousiodoteses",
    src: ["gov.gr", "https://www.gov.gr/org/grnet/ellenes-tou-exoterikou/ekdose-exousiodoteses"],
    rules: {},
  },
  {
    id: "syntagi", cat: "paperwork", title: "Συνταγές Γιατρού στο Κινητό", amount: "Χωρίς χαρτί και μετακίνηση",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Ο γιατρός σού στέλνει τη συνταγή με μήνυμα ή email. Πηγαίνεις στο φαρμακείο με το κινητό και τον ΑΜΚΑ σου.",
    who: "Για όλους όσοι έχουν ΑΜΚΑ.",
    docs: ["ΑΜΚΑ", "Αριθμός κινητού ή email", "Κωδικοί Taxisnet, μόνο για την πρώτη φορά"],
    steps: ["Πάτησε το κουμπί στο τέλος για να ανοίξει η υπηρεσία στο gov.gr.", "Συνδέσου και δήλωσε το κινητό ή το email σου.", "Ζήτησε από τον γιατρό να σου στέλνει τις συνταγές ηλεκτρονικά.", "Δείξε το μήνυμα στο φαρμακείο."],
    tip: "Αν χάσεις το μήνυμα, ο φαρμακοποιός βρίσκει τη συνταγή με τον ΑΜΚΑ σου και έναν κωδικό που έρχεται στο κινητό.",
    url: "https://www.gov.gr/ipiresies/ugeia-kai-pronoia/phakelos-ugeias/aule-suntagographese",
    src: ["gov.gr", "https://www.gov.gr/ipiresies/ugeia-kai-pronoia/phakelos-ugeias/aule-suntagographese"],
    rules: {},
  },
];

/* ------------------------------------------------------------------ */
/* 2. ΛΟΓΙΚΗ                                                           */
/* ------------------------------------------------------------------ */

const today = new Date().toLocaleDateString("sv-SE"); // π.χ. 2026-12-24, τοπική ώρα
const daysOld = Math.floor((Date.parse(today) - Date.parse(CHECKED_ON)) / 86400000);

const BENEFITS = BENEFIT_DATA.map((b) => {
  if (!b.phases) return b;
  const phase = b.phases.find(([until]) => today <= until) || ["", "check", "Έλεγξε την επίσημη σελίδα"];
  return { ...b, status: phase[1], deadline: phase[2] || b.deadline };
});

// Επιστρέφει false (δεν ταιριάζει), "yes" ή "near" (κοντά στο όριο εισοδήματος).
function matchBenefit(benefit, answers) {
  const { cap, ...lists } = benefit.rules;
  for (const key in lists) if (![].concat(answers[key]).some((v) => lists[key].includes(v))) return false;
  if (!cap) return "yes";
  const raw = cap[answers.family];
  if (!raw) return false;
  const limit = typeof raw === "function" ? raw(answers.kids) : raw;
  const band = QUESTIONS.find((q) => q.id === "income").options.find((o) => o.id === answers.income);
  if (band.lo >= limit[1]) return false;
  return band.hi <= limit[0] ? "yes" : "near";
}

const byStatus = (a, b) => STATUS[a.status].order - STATUS[b.status].order;

// Κάποιες ερωτήσεις και επιλογές εμφανίζονται μόνο όταν έχουν νόημα (π.χ. «Πόσα παιδιά έχεις;»).
const visible = (list, answers) => list.filter((x) => !x.when || x.when(answers));
const questionsFor = (answers) => visible(QUESTIONS, answers);
const answered = (q, answers) => (q.multi ? (answers[q.id] || []).length > 0 : Boolean(answers[q.id]));
const isComplete = (answers) => questionsFor(answers).every((q) => answered(q, answers));
const answerLabel = (q, answers) => {
  const picked = [].concat(answers[q.id]);
  return q.options.filter((o) => picked.includes(o.id)).map((o) => o.label).join(", ");
};

// Αναζήτηση χωρίς τόνους και κεφαλαία: «επιδομα» βρίσκει «Επίδομα».
const plain = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ς/g, "σ");

// Οι απαντήσεις μένουν μόνο σε αυτή την καρτέλα και σβήνουν όταν κλείσει.
const STORE = "ti-dikaioumai-2";
function loadSaved() {
  try { return JSON.parse(sessionStorage.getItem(STORE)) || {}; } catch { return {}; }
}
function save(state) {
  try { sessionStorage.setItem(STORE, JSON.stringify(state)); } catch { /* χωρίς αποθήκευση */ }
}

/* ------------------------------------------------------------------ */
/* 3. ΚΟΜΜΑΤΙΑ ΤΗΣ ΟΘΟΝΗΣ                                              */
/* ------------------------------------------------------------------ */

const FOCUS = "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-700";
const BTN = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-lg font-bold transition-colors ${FOCUS}`;
const PRIMARY = `${BTN} bg-blue-700 text-white hover:bg-blue-900`;
const SECONDARY = `${BTN} border-2 border-stone-900 bg-white text-stone-950 hover:bg-stone-100`;
const WRAP = "mx-auto w-full max-w-6xl px-4 sm:px-6";

function StatusPill({ status }) {
  const { label, icon: Icon, cls } = STATUS[status];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-base font-semibold ${cls}`}>
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}

function Header({ size, setSize, goHome }) {
  const sizes = [["Κανονικά γράμματα", "text-base"], ["Μεγάλα γράμματα", "text-xl"], ["Πολύ μεγάλα γράμματα", "text-2xl"]];
  return (
    <header className="bg-yellow-300">
      <div className={`${WRAP} flex flex-wrap items-center justify-between gap-x-3 py-3`}>
        <button type="button" onClick={goHome} className={`rounded-lg py-2 text-left text-xl font-extrabold text-stone-950 sm:text-2xl ${FOCUS}`}>
          Τι δικαιούμαι;
        </button>
        <div className="flex shrink-0 items-center gap-1" role="group" aria-label="Μέγεθος γραμμάτων">
          {sizes.map(([label, cls], i) => (
            <button
              key={label} type="button" aria-label={label} title={label} aria-pressed={size === i} onClick={() => setSize(i)}
              className={`flex h-11 w-11 items-center justify-center rounded-lg font-bold ${cls} ${FOCUS} ${size === i ? "bg-stone-950 text-white" : "text-stone-950 hover:bg-yellow-400"}`}
            >
              Α
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

function Quiz({ answers, step, setStep, onAnswer, onToggle, onDone, editing }) {
  const questions = questionsFor(answers);
  const q = questions[step];
  const total = questions.length;
  const heading = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  return (
    <div className="mx-auto w-full max-w-xl">
      {/* Το μηχάνημα που βγάζει χαρτάκι προτεραιότητας */}
      <div className="rounded-t-3xl rounded-b-xl bg-blue-700 px-5 pb-4 pt-4">
        <p className="text-center text-lg font-bold text-white">Εδώ δεν περιμένεις σε ουρά</p>
        <div className="mt-3 h-4 rounded-full bg-stone-950" />
      </div>

      <section aria-labelledby="question" className="relative mx-5 -mt-6 bg-white pb-6 shadow-xl sm:mx-8">
        <div className="flex items-end justify-between px-5 pb-3 pt-6 sm:px-7">
          <p className="text-lg font-semibold text-stone-700">
            Βήμα <span className="mx-1 text-5xl font-extrabold leading-none text-stone-950">{step + 1}</span> από {total}
          </p>
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className={`-mr-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-lg font-bold text-blue-800 hover:underline ${FOCUS}`}>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Πίσω
            </button>
          )}
        </div>
        <div className="px-5 sm:px-7">
          <div
            role="progressbar" aria-label="Πρόοδος ερωτηματολογίου" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1}
            className="h-3 overflow-hidden rounded-full bg-stone-200"
          >
            <div className="h-full rounded-full bg-blue-700 transition-all duration-300" style={{ width: `${((step + 1) / total) * 100}%` }} />
          </div>
        </div>

        {/* Διάτρητη γραμμή του χαρτιού */}
        <div className="relative my-5" aria-hidden="true">
          <div className="mx-5 border-t-2 border-dashed border-stone-400" />
          <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-yellow-300" />
          <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-yellow-300" />
        </div>

        <div className="px-5 sm:px-7">
          <h2 id="question" ref={heading} tabIndex={-1} className="text-2xl font-extrabold leading-tight text-stone-950 outline-none">
            {q.title}
          </h2>
          {q.help && <p className="mt-2 text-lg text-stone-700">{q.help}</p>}
          <div className="mt-4 grid gap-3">
            {visible(q.options, answers).map((o) => {
              const selected = [].concat(answers[q.id]).includes(o.id);
              return (
                <button
                  key={o.id} type="button" aria-pressed={selected} onClick={() => (q.multi ? onToggle(q.id, o.id) : onAnswer(q.id, o.id))}
                  className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left transition-colors ${FOCUS} ${selected ? "border-blue-700 bg-blue-700 text-white" : "border-stone-400 bg-white text-stone-950 hover:border-blue-700 hover:bg-blue-50"}`}
                >
                  <span className="min-w-0">
                    <span className="block text-lg font-bold">{o.label}</span>
                    {o.hint && <span className={`block text-base ${selected ? "text-white" : "text-stone-700"}`}>{o.hint}</span>}
                  </span>
                  {selected ? <Check className="h-6 w-6 shrink-0" aria-hidden="true" /> : q.multi
                    ? <span className="h-6 w-6 shrink-0 rounded-md border-2 border-stone-500" aria-hidden="true" />
                    : <ArrowRight className="h-5 w-5 shrink-0 text-stone-500" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          {q.multi && (
            <button type="button" disabled={!answered(q, answers)} onClick={onDone} className={`${PRIMARY} mt-4 w-full disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-700`}>
              Δες τι δικαιούσαι <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          {!q.multi && answers[q.id] && !editing && step < total - 1 && (
            <button type="button" onClick={() => setStep(step + 1)} className={`${PRIMARY} mt-4 w-full`}>
              Επόμενο <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function BenefitCard({ benefit, near, onOpen }) {
  const cat = CATEGORIES.find((c) => c.id === benefit.cat);
  const note = [benefit.note, near && "Είσαι κοντά στο όριο εισοδήματος, έλεγξέ το"].filter(Boolean);
  return (
    <li className="flex flex-col rounded-2xl border-2 border-stone-300 bg-white">
      <div className="flex flex-1 flex-col items-start p-5">
        <StatusPill status={benefit.status} />
        <h3 className="mt-4 text-xl font-bold leading-snug text-stone-950">{benefit.title}</h3>
        <p className="mt-2 text-3xl font-extrabold leading-tight text-blue-800">{benefit.amount}</p>
        {benefit.amountNote && <p className="mt-1 text-base text-stone-700">{benefit.amountNote}</p>}
        {note.map((text) => (
          <p key={text} className="mt-3 flex gap-2 text-base font-semibold text-stone-900">
            <Info className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" /> {text}
          </p>
        ))}
      </div>
      <div className="border-t-2 border-dashed border-stone-300 p-5">
        <p className="flex gap-2 text-base text-stone-900">
          <CalendarDays className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span><span className="font-bold">Προθεσμία:</span> {benefit.deadline}</span>
        </p>
        <p className="mt-2 flex items-center gap-2 text-base text-stone-700">
          <cat.icon className="h-5 w-5 shrink-0" aria-hidden="true" /> {cat.label}
        </p>
        <button type="button" onClick={() => onOpen(benefit.id)} aria-label={`Δες οδηγίες: ${benefit.title}`} className={`${PRIMARY} mt-4 w-full`}>
          Δες οδηγίες <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

const GRID = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

function Results({ answers, onOpen, onEdit, onReset, onBrowse }) {
  const matches = useMemo(
    () => BENEFITS.map((b) => ({ b, m: matchBenefit(b, answers) })).filter((x) => x.m).sort((x, y) => byStatus(x.b, y.b)),
    [answers],
  );
  const open = matches.filter((x) => x.b.status === "open").length;
  const heading = useRef(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, []);

  return (
    <main>
      <div className="bg-yellow-300">
        <div className={`${WRAP} pb-10 pt-6`}>
          <h1 ref={heading} tabIndex={-1} className="max-w-3xl text-4xl font-extrabold leading-tight text-stone-950 outline-none sm:text-5xl">
            {matches.length} παροχές ταιριάζουν σε σένα
          </h1>
          <p className="mt-3 max-w-2xl text-xl text-stone-900">
            {open === 1 ? "Για 1 από αυτές μπορείς" : `Για ${open} από αυτές μπορείς`} να κάνεις αίτηση τώρα.
            Ξεκίνα από τις πρώτες κάρτες.
          </p>
          <h2 className="mt-6 text-lg font-bold text-stone-950">Οι απαντήσεις σου. Πάτησε για αλλαγή:</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {questionsFor(answers).map((q, i) => (
              <button
                key={q.id} type="button" onClick={() => onEdit(i)}
                aria-label={`Αλλαγή: ${q.short}, ${answerLabel(q, answers)}`}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-left text-base font-semibold text-stone-950 hover:bg-stone-100 ${FOCUS}`}
              >
                {answerLabel(q, answers)}
                <Pencil className="h-4 w-4 shrink-0 text-blue-800" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={`${WRAP} py-10`}>
        <ul className={GRID}>
          {matches.map(({ b, m }) => <BenefitCard key={b.id} benefit={b} near={m === "near"} onOpen={onOpen} />)}
        </ul>
        <p className="mt-6 max-w-3xl text-lg text-stone-800">
          Το αποτέλεσμα είναι μια πρώτη εκτίμηση. Για κάθε παροχή ελέγχονται και άλλα στοιχεία, όπως τα ακίνητα που έχεις και τα χρόνια που ζεις στην Ελλάδα.
          Την τελική απάντηση τη δίνει πάντα η υπηρεσία.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onReset} className={SECONDARY}><RotateCcw className="h-5 w-5" aria-hidden="true" /> Ξεκίνα από την αρχή</button>
          <button type="button" onClick={onBrowse} className={SECONDARY}><Search className="h-5 w-5" aria-hidden="true" /> Δες όλες τις παροχές</button>
        </div>
      </div>
    </main>
  );
}

function Catalogue({ onOpen }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [onlyOpen, setOnlyOpen] = useState(false);

  const list = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    return BENEFITS.filter((b) => {
      if (cat !== "all" && b.cat !== cat) return false;
      if (onlyOpen && b.status !== "open") return false;
      const text = plain([b.title, b.what, b.who, CATEGORIES.find((c) => c.id === b.cat).label].join(" "));
      return words.every((w) => text.includes(w));
    }).sort(byStatus);
  }, [query, cat, onlyOpen]);

  const chip = (on) =>
    `inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-4 py-2 text-lg font-semibold ${FOCUS} ${on ? "border-stone-950 bg-stone-950 text-white" : "border-stone-400 bg-white text-stone-950 hover:border-stone-950"}`;

  return (
    <section id="ola" aria-labelledby="ola-title" className={`${WRAP} py-12`}>
      <h2 id="ola-title" tabIndex={-1} className="text-3xl font-extrabold text-stone-950 outline-none sm:text-4xl">Ξέρεις τι ψάχνεις;</h2>
      <p className="mt-2 text-lg text-stone-800">Βρες το απευθείας, χωρίς ερωτήσεις.</p>

      <div className="relative mt-5 max-w-2xl">
        <label htmlFor="search" className="sr-only">Αναζήτηση παροχής</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-stone-700" aria-hidden="true" />
        <input
          id="search" type="text" inputMode="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Π.χ. ενοίκιο, ρεύμα, παιδί"
          className={`h-14 w-full rounded-xl border-2 border-stone-700 bg-white pl-14 pr-14 text-lg text-stone-950 placeholder:text-stone-600 ${FOCUS}`}
        />
        {query && (
          <button type="button" aria-label="Καθαρισμός αναζήτησης" onClick={() => setQuery("")} className={`absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-lg hover:bg-stone-100 ${FOCUS}`}>
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Φίλτρα κατηγορίας">
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={chip(cat === "all")}>Όλα</button>
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={chip(cat === c.id)}>
            <c.icon className="h-5 w-5" aria-hidden="true" /> {c.label}
          </button>
        ))}
      </div>

      <div className="mb-5 mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p role="status" className="text-lg font-bold text-stone-950">{list.length === 1 ? "1 παροχή" : `${list.length} παροχές`}</p>
        <label htmlFor="only-open" className="flex min-h-11 cursor-pointer items-center gap-3 text-lg text-stone-950">
          <input id="only-open" type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} className={`h-6 w-6 accent-blue-700 ${FOCUS}`} />
          Μόνο όσες είναι ανοιχτές τώρα
        </label>
      </div>

      {list.length ? (
        <ul className={GRID}>{list.map((b) => <BenefitCard key={b.id} benefit={b} onOpen={onOpen} />)}</ul>
      ) : (
        <div className="rounded-2xl bg-stone-100 p-6">
          <p className="text-xl font-bold text-stone-950">Δεν βρήκαμε κάτι με αυτά τα φίλτρα.</p>
          <p className="mt-1 text-lg text-stone-800">Δοκίμασε μια πιο απλή λέξη ή δες όλες τις παροχές.</p>
          <button type="button" onClick={() => { setQuery(""); setCat("all"); setOnlyOpen(false); }} className={`${SECONDARY} mt-4`}>Καθαρισμός φίλτρων</button>
        </div>
      )}
      <p className="mt-5 text-base text-stone-700">Τα στοιχεία ελέγχθηκαν στις {DATA_DATE}.</p>
    </section>
  );
}

function Guide({ benefit, checked, toggle, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = before; };
  }, []);

  const done = benefit.docs.filter((_, i) => checked[`${benefit.id}:${i}`]).length;
  const host = new URL(benefit.url).hostname.replace("www.", "");
  const H3 = "text-2xl font-extrabold text-stone-950";

  return (
    <dialog
      ref={dialog} aria-labelledby="guide-title" onClose={onClose}
      onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
      className="fixed inset-0 m-auto w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 text-stone-950"
      style={{ maxHeight: "94dvh", width: "calc(100% - 16px)" }}
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-3 bg-yellow-300 px-5 py-4 sm:px-8">
        <h2 id="guide-title" className="pt-1.5 text-2xl font-extrabold leading-tight">{benefit.title}</h2>
        <button type="button" aria-label="Κλείσιμο οδηγιών" onClick={() => dialog.current.close()} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-stone-950 text-white hover:bg-stone-800 ${FOCUS}`}>
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="grid gap-8 px-5 py-6 sm:px-8">
        <div>
          <StatusPill status={benefit.status} />
          <p className="mt-3 text-4xl font-extrabold leading-tight text-blue-800">{benefit.amount}</p>
          {benefit.amountNote && <p className="mt-1 text-lg text-stone-800">{benefit.amountNote}</p>}
          <p className="mt-2 text-lg"><span className="font-bold">Προθεσμία:</span> {benefit.deadline}</p>
        </div>

        <section>
          <h3 className={H3}>Τι είναι με απλά λόγια</h3>
          <p className="mt-2 text-xl leading-relaxed">{benefit.what}</p>
        </section>

        <section>
          <h3 className={H3}>Για ποιον είναι</h3>
          <p className="mt-2 text-lg leading-relaxed">{benefit.who}</p>
        </section>

        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className={H3}>Τι θα χρειαστείς</h3>
            <p role="status" className="text-lg font-semibold">{done === benefit.docs.length ? "Τα έχεις όλα" : `${done} από ${benefit.docs.length} έτοιμα`}</p>
          </div>
          <ul className="mt-3 divide-y-2 divide-stone-200 border-y-2 border-stone-200">
            {benefit.docs.map((doc, i) => {
              const key = `${benefit.id}:${i}`;
              return (
                <li key={key}>
                  <label htmlFor={`doc-${i}`} className="flex min-h-14 cursor-pointer items-center gap-4 py-3 text-lg">
                    <input id={`doc-${i}`} type="checkbox" checked={!!checked[key]} onChange={() => toggle(key)} className={`h-7 w-7 shrink-0 accent-blue-700 ${FOCUS}`} />
                    <span className={checked[key] ? "text-stone-600 line-through" : ""}>{doc}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <h3 className={H3}>Βήμα βήμα</h3>
          <ol className="mt-4 grid gap-4">
            {benefit.steps.map((text, i) => (
              <li key={i} className="flex gap-4 text-lg leading-relaxed">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-950 font-bold text-white" aria-hidden="true">{i + 1}</span>
                <span className="pt-0.5">{text}</span>
              </li>
            ))}
          </ol>
        </section>

        {benefit.tip && (
          <p className="flex gap-3 rounded-xl bg-blue-100 p-4 text-lg text-blue-950">
            <Info className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /> <span><b>Καλό να ξέρεις:</b> {benefit.tip}</span>
          </p>
        )}
        {benefit.src && (
          <p className="text-base text-stone-700">
            Έλεγχος στοιχείων στις {DATA_DATE}. Πηγή:{" "}
            <a href={benefit.src[1]} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-800 underline">{benefit.src[0]}</a>
          </p>
        )}
      </div>

      <div className="sticky bottom-0 border-t-2 border-stone-300 bg-white px-5 py-4 sm:px-8">
        <a href={benefit.url} target="_blank" rel="noopener noreferrer" className={`${PRIMARY} w-full text-center`}>
          <span>{benefit.status === "open" && !benefit.infoOnly ? "Μετάβαση στην επίσημη αίτηση" : "Μετάβαση στην επίσημη σελίδα"} ({host.endsWith("gov.gr") ? "gov.gr" : host})</span>
          <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </dialog>
  );
}

function Share() {
  const [msg, setMsg] = useState("");
  const url = window.location.origin + window.location.pathname;
  const text = encodeURIComponent(`Δες ποια επιδόματα μπορεί να δικαιούσαι, με λίγες απλές ερωτήσεις: ${url}`);
  // Μέσα σε προεπισκόπηση η διεύθυνση δεν είναι η πραγματική, οπότε δεν τη μοιράζουμε.
  const preview = window.self !== window.top;
  const guard = (e) => {
    if (!preview) return;
    e.preventDefault();
    setMsg("Η κοινοποίηση θα δουλέψει μόλις η σελίδα ανέβει στη δική της διεύθυνση.");
  };
  const copy = async (e) => {
    if (preview) return guard(e);
    try { await navigator.clipboard.writeText(url); setMsg("Αντιγράφηκε. Κάνε επικόλληση όπου θέλεις."); }
    catch { setMsg(`Αντέγραψε τη διεύθυνση: ${url}`); }
  };
  return (
    <section aria-labelledby="share-title" className="bg-yellow-300">
      <div className={`${WRAP} grid items-center gap-6 py-10 lg:grid-cols-2`}>
        <div>
          <h2 id="share-title" className="text-3xl font-extrabold leading-tight">Ξέρεις κάποιον που του χρειάζεται;</h2>
          <p className="mt-2 text-lg">Στείλε του τη σελίδα. Οι δικές σου απαντήσεις δεν στέλνονται.</p>
        </div>
        <div>
          <div className="flex flex-wrap gap-3">
            <a href={`viber://forward?text=${text}`} onClick={guard} className={SECONDARY}><MessageCircle className="h-5 w-5" aria-hidden="true" /> Viber</a>
            <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer" onClick={guard} className={SECONDARY}><MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp</a>
            <button type="button" onClick={copy} className={SECONDARY}><Copy className="h-5 w-5" aria-hidden="true" /> Αντιγραφή</button>
          </div>
          <p role="status" className="mt-3 min-h-7 text-lg font-semibold" style={{ overflowWrap: "anywhere" }}>{msg}</p>
        </div>
      </div>
    </section>
  );
}

function Help() {
  return (
    <section aria-labelledby="help-title" className="bg-blue-700 text-white">
      <div className={`${WRAP} grid items-start gap-8 py-12 lg:grid-cols-2`}>
        <div>
          <h2 id="help-title" className="text-3xl font-extrabold leading-tight sm:text-4xl">Δυσκολεύεσαι με τον υπολογιστή;</h2>
          <p className="mt-2 text-lg">Μπορείς να βρεις άνθρωπο να σε βοηθήσει, δωρεάν.</p>
        </div>
        <ul className="grid gap-4 text-lg">
          <li className="flex gap-3"><House className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span><b>Κέντρο Κοινότητας του δήμου σου:</b> κάνουν μαζί σου αιτήσεις για επιδόματα.</span></li>
          <li className="flex gap-3"><FileText className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span><b>ΚΕΠ:</b> για έγγραφα, βεβαιώσεις και εξουσιοδοτήσεις.</span></li>
          <li className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span><b>Τηλέφωνο <a href="tel:1555" className="underline">1555</a>:</b> για ερωτήσεις προς ΕΦΚΑ, ΔΥΠΑ και ΟΠΕΚΑ, χωρίς χρέωση.</span></li>
        </ul>
      </div>
    </section>
  );
}

function Legal({ onBack }) {
  const heading = useRef(null);
  useEffect(() => { window.scrollTo(0, 0); heading.current?.focus({ preventScroll: true }); }, []);
  const H = "mt-8 text-2xl font-extrabold";
  const P = "mt-2 text-lg leading-relaxed";
  return (
    <main className={`${WRAP} py-10`}>
      <div className="max-w-3xl">
        <h1 ref={heading} tabIndex={-1} className="text-4xl font-extrabold leading-tight outline-none">Απόρρητο και όροι χρήσης</h1>
        <p className={P}>Τελευταία ενημέρωση: {DATA_DATE}</p>

        <h2 className={H}>Ποιοι είμαστε</h2>
        <p className={P}>
          Το «Τι δικαιούμαι;» είναι ιδιωτική, ανεξάρτητη σελίδα ενημέρωσης. Δεν ανήκει στο Δημόσιο, στο gov.gr, στον ΟΠΕΚΑ,
          στη ΔΥΠΑ ή στην ΑΑΔΕ και δεν συνεργάζεται με αυτούς.
        </p>
        <p className={P}>
          {SITE.owner && SITE.email
            ? <>Υπεύθυνος: {SITE.owner}. Επικοινωνία: <a className="font-bold text-blue-800 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></>
            : "Τα στοιχεία του υπευθύνου θα συμπληρωθούν πριν ανοίξει η σελίδα στο κοινό."}
        </p>

        <h2 className={H}>Ποια στοιχεία σου κρατάμε</h2>
        <p className={P}>
          Κανένα. Δεν ζητάμε όνομα, ΑΦΜ, ΑΜΚΑ, email ή τηλέφωνο. Οι απαντήσεις σου, μαζί με όσα λες για εγκυμοσύνη ή αναπηρία, και όσα τσεκάρεις μένουν μόνο στη δική σου συσκευή,
          για να μη χαθούν αν ανανεώσεις τη σελίδα. Σβήνουν όταν κλείσεις την καρτέλα και δεν στέλνονται σε εμάς.
        </p>
        <p className={P}>
          Δεν χρησιμοποιούμε cookies, διαφημίσεις ή εργαλεία που σε παρακολουθούν. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει
          για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.
        </p>
        <p className={P}>
          Αν πιστεύεις ότι παραβιάζονται τα προσωπικά σου δεδομένα, μπορείς να απευθυνθείς στην Αρχή Προστασίας Δεδομένων
          Προσωπικού Χαρακτήρα, στο <a className="font-bold text-blue-800 underline" href="https://www.dpa.gr" target="_blank" rel="noopener noreferrer">dpa.gr</a>.
        </p>

        <h2 className={H}>Τι σημαίνει το αποτέλεσμα</h2>
        <p className={P}>
          Το αποτέλεσμα είναι μια πρώτη εκτίμηση από λίγες απαντήσεις. Δεν είναι απόφαση, εγγύηση ή νομική και φορολογική συμβουλή.
          Κάθε παροχή έχει και άλλους όρους, όπως η περιουσία ή τα χρόνια που ζεις στην Ελλάδα. Την απάντηση τη δίνει μόνο η αρμόδια υπηρεσία.
        </p>

        <h2 className={H}>Πόσο φρέσκα είναι τα στοιχεία</h2>
        <p className={P}>
          Τα ελέγξαμε στις {DATA_DATE}. Ποσά, όρια και ημερομηνίες αλλάζουν, γι' αυτό επιβεβαίωσέ τα στην επίσημη σελίδα πριν κάνεις αίτηση.
          Στις οδηγίες κάθε παροχής γράφουμε από πού πήραμε τα στοιχεία.
        </p>

        <h2 className={H}>Σύνδεσμοι σε άλλες σελίδες</h2>
        <p className={P}>
          Οι σύνδεσμοι οδηγούν σε σελίδες που δεν ελέγχουμε και έχουν δικούς τους όρους. Βάλε τους κωδικούς Taxisnet μόνο σε επίσημη σελίδα του Δημοσίου.
          Εμείς δεν θα σου τους ζητήσουμε ποτέ.
        </p>

        <button type="button" onClick={onBack} className={`${PRIMARY} mt-8`}><ArrowLeft className="h-5 w-5" aria-hidden="true" /> Πίσω στην εφαρμογή</button>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* 4. ΕΦΑΡΜΟΓΗ                                                         */
/* ------------------------------------------------------------------ */

export default function App() {
  const saved = useRef(loadSaved()).current;
  const [answers, setAnswers] = useState(saved.answers || {});
  const [step, setStep] = useState(Math.min(saved.step || 0, questionsFor(saved.answers || {}).length - 1));
  const [view, setView] = useState(saved.view === "results" && isComplete(saved.answers || {}) ? "results" : "home");
  const [editing, setEditing] = useState(false);
  const [checked, setChecked] = useState(saved.checked || {});
  const [size, setSize] = useState(saved.size || 0);
  const [openId, setOpenId] = useState(null);

  useEffect(() => save({ answers, step, view, checked, size }), [answers, step, view, checked, size]);
  // Όλα τα μεγέθη είναι σε rem, άρα μεγαλώνει ολόκληρη η σελίδα.
  useEffect(() => { document.documentElement.style.fontSize = ["100%", "115%", "130%"][size]; }, [size]);

  // Μετά από κάθε απάντηση: πήγαινε στην επόμενη ερώτηση που λείπει, ή στα αποτελέσματα.
  const advance = (next, last) => {
    if (!editing && !last) return setStep(step + 1);
    const missing = questionsFor(next).findIndex((q) => !answered(q, next));
    if (missing >= 0) return setStep(missing);
    setEditing(false);
    setView("results");
  };
  const onAnswer = (id, value) => {
    const next = { ...answers, [id]: value };
    if (next.family !== "kids") {
      delete next.kids;
      if (next.extra) next.extra = next.extra.filter((x) => x !== "toddler");
    }
    setAnswers(next);
    advance(next, step === questionsFor(next).length - 1);
  };
  // Στην ερώτηση με πολλές επιλογές, το «Τίποτα από αυτά» καθαρίζει τις υπόλοιπες.
  const onToggle = (id, value) => {
    const now = answers[id] || [];
    const list = value === "nothing" ? ["nothing"]
      : now.includes(value) ? now.filter((x) => x !== value)
      : [...now.filter((x) => x !== "nothing"), value];
    setAnswers({ ...answers, [id]: list });
  };
  const goHome = () => { setEditing(false); setView("home"); window.scrollTo(0, 0); };
  const reset = () => { setAnswers({}); setStep(0); goHome(); };
  const edit = (i) => { setStep(i); setEditing(true); setView("home"); window.scrollTo(0, 0); };
  const browse = () => {
    setView("home");
    setTimeout(() => {
      const el = document.getElementById("ola-title");
      el?.scrollIntoView({ block: "start" });
      el?.focus({ preventScroll: true });
    }, 0);
  };

  const current = BENEFITS.find((b) => b.id === openId);

  return (
    <div className="min-h-screen bg-white text-stone-950" style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" }}>
      <Header size={size} setSize={setSize} goHome={goHome} />

      {daysOld > 45 && (
        <p className="bg-stone-950 px-4 py-3 text-center text-lg font-semibold text-white">
          Τα στοιχεία ελέγχθηκαν τελευταία φορά στις {DATA_DATE}. Επιβεβαίωσέ τα στην επίσημη σελίδα.
        </p>
      )}

      {view === "legal" ? (
        <Legal onBack={() => { setView(isComplete(answers) && !editing ? "results" : "home"); window.scrollTo(0, 0); }} />
      ) : view === "results" ? (
        <Results answers={answers} onOpen={setOpenId} onEdit={edit} onReset={reset} onBrowse={browse} />
      ) : (
        <main>
          <div className="bg-yellow-300">
            <div className={`${WRAP} grid items-center gap-8 pb-12 pt-4 lg:grid-cols-2 lg:pt-8`}>
              <div>
                <h1 className="text-4xl font-extrabold leading-tight text-stone-950 sm:text-5xl">
                  Βρες ποια επιδόματα δικαιούσαι
                </h1>
                <p className="mt-3 max-w-lg text-xl leading-relaxed text-stone-900">
                  Απάντησε σε λίγες απλές ερωτήσεις και δες τι σου ταιριάζει και πώς να το ζητήσεις.
                </p>
                <p className="mt-4 flex max-w-lg gap-3 text-lg font-semibold text-stone-950">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                  Δεν ζητάμε όνομα ή ΑΦΜ.
                </p>
                <div className="mt-5 hidden lg:block">
                  <button type="button" onClick={browse} className={SECONDARY}>
                    <Search className="h-5 w-5" aria-hidden="true" /> Αναζήτηση χωρίς ερωτήσεις
                  </button>
                </div>
              </div>
              <Quiz answers={answers} step={step} setStep={setStep} onAnswer={onAnswer} onToggle={onToggle} onDone={() => advance(answers, true)} editing={editing} />
            </div>
          </div>
          <Catalogue onOpen={setOpenId} />
        </main>
      )}

      {view !== "legal" && <Share />}
      <Help />

      <footer className="bg-stone-950 text-white">
        <div className={`${WRAP} grid gap-4 py-10 text-lg lg:grid-cols-2`}>
          <p>
            Το «Τι δικαιούμαι;» είναι ανεξάρτητη σελίδα και δεν ανήκει στο Δημόσιο.
            Τα στοιχεία ελέγχθηκαν στις {DATA_DATE} και μπορεί να αλλάξουν. Πριν κάνεις αίτηση, δες την επίσημη σελίδα.
          </p>
          <div>
            <p>Οι απαντήσεις σου μένουν μόνο στη συσκευή σου και σβήνουν όταν κλείσεις την καρτέλα.</p>
            <button type="button" onClick={() => setView("legal")} className="mt-2 min-h-11 rounded-lg text-left font-bold text-yellow-300 underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-yellow-300">
              Απόρρητο και όροι χρήσης
            </button>
          </div>
        </div>
      </footer>

      {current && (
        <Guide
          key={current.id} benefit={current} checked={checked} onClose={() => setOpenId(null)}
          toggle={(key) => setChecked((c) => ({ ...c, [key]: !c[key] }))}
        />
      )}
    </div>
  );
}
