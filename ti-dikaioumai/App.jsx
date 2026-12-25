import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Accessibility, ArrowLeft, ArrowRight, Baby, Briefcase, CalendarDays, Check, CircleCheck, Clock, Copy, ExternalLink, Flag,
  FileText, GraduationCap, House, Info, Lock, MessageCircle, Pencil, Phone, Printer, RotateCcw, Search, ShieldCheck,
  Wallet, X, Zap,
  Car, HeartPulse, Send, Square, Volume2,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* 1. ΔΕΔΟΜΕΝΑ (έλεγχος: 24 Δεκεμβρίου 2026)                           */
/* ------------------------------------------------------------------ */

// Γλώσσα: τη δίνει το <html lang>. Κάθε γλώσσα εκτός από τα Ελληνικά έχει δικό της φάκελο: en/, sq/, ru/.
// Τα κλειδιά είναι τα ελληνικά κείμενα. Ό,τι λείπει από τη λίστα, εμφανίζεται στα Ελληνικά.
const LANGUAGES = { el: "Ελληνικά", en: "English", sq: "Shqip", ru: "Русский" };
const LOCALE = { en: "en-GB", sq: "sq-AL", ru: "ru-RU" };
const PAGE_LANG = typeof document !== "undefined" ? document.documentElement.lang : "el";
const LANG = LANGUAGES[PAGE_LANG] ? PAGE_LANG : "el";

// Τα στοιχεία διαβάζονται από το paroxes.js. Αν λείπει, χρησιμοποιούνται όσα γράφει αυτό το αρχείο.
const LIVE = (typeof window !== "undefined" && window.PAROXES) || null;
const CHECKED_ON = LIVE ? LIVE.checkedOn : "2026-12-24";
const DATA_DATE = LANG !== "el"
  ? new Date(`${CHECKED_ON}T12:00:00`).toLocaleDateString(LOCALE[LANG], { day: "numeric", month: "long", year: "numeric" })
  : LIVE ? LIVE.dateText : "24 Δεκεμβρίου 2026";

// Στοιχεία υπευθύνου: διαβάζονται από το stoixeia.js, για να αλλάζουν χωρίς κώδικα.
// Προθεσμίες, φωνή και μέτρηση, από το voithos.js. Αν λείπει, η εφαρμογή δουλεύει χωρίς αυτά.
const HELPER = (typeof window !== "undefined" && window.VOITHOS) || null;
const count = (name) => HELPER && HELPER.count(`${name}-${LANG}`);
const SITE = (typeof window !== "undefined" && window.SITE_INFO) || {};

const DICT = {
 "en": {
  "Ηλικία": "Age",
  "Πόσων χρονών είσαι;": "How old are you?",
  "18 έως 29": "18 to 29",
  "30 έως 64": "30 to 64",
  "65 και πάνω": "65 and over",
  "Εργασία": "Work",
  "Με τι ασχολείσαι τώρα;": "What do you do at the moment?",
  "Φοιτητής / Φοιτήτρια": "Student",
  "Μισθωτός / Μισθωτή": "Employee",
  "Ελεύθερος επαγγελματίας": "Self-employed",
  "Άνεργος / Άνεργη": "Unemployed",
  "Συνταξιούχος": "Pensioner",
  "Δεν εργάζομαι": "I don't work",
  "Για παράδειγμα οικιακά, χωρίς κάρτα ανεργίας": "For example homemaker, without an unemployment card",
  "Οικογένεια": "Family",
  "Ποια είναι η οικογενειακή σου κατάσταση;": "What is your family situation?",
  "Άγαμος / Άγαμη": "Single",
  "Επίσης διαζευγμένοι ή σε χηρεία, χωρίς παιδιά": "Also divorced or widowed, without children",
  "Έγγαμος / Έγγαμη": "Married",
  "Ή με σύμφωνο συμβίωσης, χωρίς παιδιά": "Or in a civil partnership, without children",
  "Με παιδιά": "With children",
  "Και για μονογονεϊκές οικογένειες": "Single-parent families too",
  "Παιδιά": "Children",
  "Πόσα παιδιά έχεις;": "How many children do you have?",
  "Μέτρα όσα είναι έως 18 χρονών, ή έως 24 αν σπουδάζουν.": "Count those up to 18, or up to 24 if they are studying.",
  "1 παιδί": "1 child",
  "2 παιδιά": "2 children",
  "3 παιδιά": "3 children",
  "4 ή περισσότερα παιδιά": "4 or more children",
  "Εισόδημα": "Income",
  "Πόσα βγάζει όλη η οικογένεια τον χρόνο;": "How much does the whole family earn a year?",
  "Βάλε περίπου το ποσό που γράφει το εκκαθαριστικό της εφορίας. Αν είσαι φοιτητής, μέτρα και το εισόδημα των γονιών σου.": "Enter roughly the amount on your tax statement. If you are a student, include your parents' income.",
  "Έως 7.000 €": "Up to €7,000",
  "7.001 έως 16.000 €": "€7,001 to €16,000",
  "16.001 έως 25.000 €": "€16,001 to €25,000",
  "25.001 έως 35.000 €": "€25,001 to €35,000",
  "Πάνω από 35.000 €": "Over €35,000",
  "Κατοικία": "Home",
  "Πού μένεις;": "Where do you live?",
  "Σε ενοίκιο": "I rent",
  "Σε δικό μου σπίτι": "I own my home",
  "Με φιλοξενούν": "Someone hosts me",
  "Για παράδειγμα γονείς ή συγγενείς": "For example parents or relatives",
  "Άλλα": "Other",
  "Ισχύει κάτι από αυτά;": "Does any of this apply?",
  "Διάλεξε όσα ταιριάζουν. Η απάντηση μένει μόνο στη συσκευή σου.": "Choose all that fit. Your answer stays only on your device.",
  "Περιμένουμε μωρό ή έχουμε νεογέννητο": "We are expecting or have a newborn",
  "Έχω παιδί έως 4 χρονών": "I have a child up to 4 years old",
  "Υπάρχει αναπηρία στην οικογένεια": "Someone in the family has a disability",
  "Τίποτα από αυτά": "None of these",
  "Στέγαση": "Housing",
  "Νέοι": "Young people",
  "Ενέργεια": "Energy",
  "Αναπηρία": "Disability",
  "Διευκολύνσεις": "Online services",
  "Ανοιχτό για αιτήσεις": "Open for applications",
  "Δίνεται χωρίς αίτηση": "Paid without applying",
  "Αναμένεται σύντομα": "Expected soon",
  "Δες αν είναι ανοιχτό": "Check if it is open",
  "Έκλεισε προς το παρόν": "Closed for now",
  "Έλεγξε την επίσημη σελίδα": "Check the official page",
  "Κανονικά γράμματα": "Normal text",
  "Μεγάλα γράμματα": "Large text",
  "Πολύ μεγάλα γράμματα": "Very large text",
  "Τι δικαιούμαι;": "What am I entitled to?",
  "Μέγεθος γραμμάτων": "Text size",
  "Α": "A",
  "Εδώ δεν περιμένεις σε ουρά": "No queue here",
  "Βήμα": "Step",
  "από": "of",
  "Πίσω": "Back",
  "Πρόοδος ερωτηματολογίου": "Quiz progress",
  "Δες τι δικαιούσαι": "See what you may get",
  "Επόμενο": "Next",
  "Είσαι κοντά στο όριο εισοδήματος, έλεγξέ το": "You are close to the income limit, please check",
  "Προθεσμία:": "Deadline:",
  "Δες οδηγίες: {0}": "See the guide: {0}",
  "Δες οδηγίες": "See the guide",
  "Για 1 από αυτές μπορείς": "For 1 of them you can",
  "Για {0} από αυτές μπορείς": "For {0} of them you can",
  "να κάνεις αίτηση τώρα. Ξεκίνα από τις πρώτες κάρτες.": "apply now. Start with the first cards.",
  "Οι απαντήσεις σου. Πάτησε για αλλαγή:": "Your answers. Tap one to change it:",
  "Αλλαγή: {0}, {1}": "Change: {0}, {1}",
  "Το αποτέλεσμα είναι μια πρώτη εκτίμηση. Για κάθε παροχή ελέγχονται και άλλα στοιχεία, όπως τα ακίνητα που έχεις και τα χρόνια που ζεις στην Ελλάδα. Την τελική απάντηση τη δίνει πάντα η υπηρεσία.": "This result is a first estimate. Each benefit has other conditions too, such as the property you own and how long you have lived in Greece. The final answer always comes from the public service.",
  "Ξεκίνα από την αρχή": "Start again",
  "Δες όλες τις παροχές": "See all benefits",
  "Ξέρεις τι ψάχνεις;": "Know what you are looking for?",
  "Βρες το απευθείας, χωρίς ερωτήσεις.": "Find it directly, without questions.",
  "Αναζήτηση παροχής": "Search for a benefit",
  "Π.χ. ενοίκιο, ρεύμα, παιδί": "E.g. rent, electricity, child",
  "Καθαρισμός αναζήτησης": "Clear search",
  "Φίλτρα κατηγορίας": "Category filters",
  "Όλα": "All",
  "1 παροχή": "1 benefit",
  "{0} παροχές": "{0} benefits",
  "Μόνο όσες είναι ανοιχτές τώρα": "Only those open now",
  "Δεν βρήκαμε κάτι με αυτά τα φίλτρα.": "Nothing matches these filters.",
  "Δοκίμασε μια πιο απλή λέξη ή δες όλες τις παροχές.": "Try a simpler word or see all benefits.",
  "Καθαρισμός φίλτρων": "Clear filters",
  "Τα στοιχεία ελέγχθηκαν στις": "Information checked on",
  "Κλείσιμο οδηγιών": "Close the guide",
  "Τι είναι με απλά λόγια": "What it is, in simple words",
  "Για ποιον είναι": "Who it is for",
  "Τι θα χρειαστείς": "What you will need",
  "Τα έχεις όλα": "You have everything",
  "{0} από {1} έτοιμα": "{0} of {1} ready",
  "Βήμα βήμα": "Step by step",
  "Καλό να ξέρεις:": "Good to know:",
  "Εκτύπωση": "Print",
  " και υπενθύμιση": " and reminder",
  "Λάθος στο: {0}": "Mistake in: {0}",
  "Βρήκες λάθος;": "Found a mistake?",
  "Έλεγχος στοιχείων στις": "Information checked on",
  ". Πηγή:": ". Source:",
  "Μετάβαση στην επίσημη αίτηση": "Go to the official application",
  "Μετάβαση στην επίσημη σελίδα": "Go to the official page",
  "Δες ποια επιδόματα μπορεί να δικαιούσαι, με λίγες απλές ερωτήσεις: {0}": "See which benefits you may be entitled to in Greece, with a few simple questions: {0}",
  "Η κοινοποίηση θα δουλέψει μόλις η σελίδα ανέβει στη δική της διεύθυνση.": "Sharing will work once the page is online at its own address.",
  "Αντιγράφηκε. Κάνε επικόλληση όπου θέλεις.": "Copied. Paste it wherever you like.",
  "Αντέγραψε τη διεύθυνση: {0}": "Copy this address: {0}",
  "Ξέρεις κάποιον που του χρειάζεται;": "Know someone who needs this?",
  "Στείλε του τη σελίδα. Οι δικές σου απαντήσεις δεν στέλνονται.": "Send them the page. Your own answers are not sent.",
  "Αντιγραφή": "Copy",
  "Δυσκολεύεσαι με τον υπολογιστή;": "Not comfortable with computers?",
  "Μπορείς να βρεις άνθρωπο να σε βοηθήσει, δωρεάν.": "You can find someone to help you, for free.",
  "Κέντρο Κοινότητας του δήμου σου:": "Community Centre (Kentro Koinotitas) of your municipality:",
  "κάνουν μαζί σου αιτήσεις για επιδόματα.": "they fill in benefit applications with you.",
  "ΚΕΠ:": "KEP (Citizens' Service Centre):",
  "για έγγραφα, βεβαιώσεις και εξουσιοδοτήσεις.": "for documents, certificates and authorisations.",
  "Τηλέφωνο": "Phone",
  "για ερωτήσεις προς ΕΦΚΑ, ΔΥΠΑ και ΟΠΕΚΑ, χωρίς χρέωση.": "for questions to EFKA, DYPA and OPEKA, free of charge.",
  "Απόρρητο και όροι χρήσης": "Privacy and terms of use",
  "Τελευταία ενημέρωση:": "Last updated:",
  "Ποιοι είμαστε": "Who we are",
  "Το «Τι δικαιούμαι;» είναι ιδιωτική, ανεξάρτητη σελίδα ενημέρωσης. Δεν ανήκει στο Δημόσιο, στο gov.gr, στον ΟΠΕΚΑ, στη ΔΥΠΑ ή στην ΑΑΔΕ και δεν συνεργάζεται με αυτούς.": "\"What am I entitled to?\" is a private, independent information page. It does not belong to the Greek State, gov.gr, OPEKA, DYPA or AADE and does not work with them.",
  "Υπεύθυνος:": "Responsible:",
  ". Επικοινωνία:": ". Contact:",
  "Τα στοιχεία του υπευθύνου θα συμπληρωθούν πριν ανοίξει η σελίδα στο κοινό.": "The contact details will be added before the page opens to the public.",
  "Ποια στοιχεία σου κρατάμε": "What information we keep",
  "Η εφαρμογή δεν κρατά κανένα. Δεν ζητάμε όνομα, ΑΦΜ, ΑΜΚΑ, email ή τηλέφωνο. Οι απαντήσεις σου, μαζί με όσα λες για εγκυμοσύνη ή αναπηρία, και όσα τσεκάρεις μένουν μόνο στη δική σου συσκευή, για να μη χαθούν αν ανανεώσεις τη σελίδα. Σβήνουν όταν κλείσεις την καρτέλα και δεν στέλνονται σε εμάς.": "Δεν ζητάμε όνομα, ΑΦΜ, ΑΜΚΑ, email ή τηλέφωνο. Οι απαντήσεις σου και τα στοιχεία που επιλέγεις μένουν στη συσκευή σου και σβήνουν όταν κλείνεις την καρτέλα. Δεν στέλνονται στη SOLVITO. Για να βελτιώνουμε τη σελίδα, η Firebase καταγράφει ανώνυμους συγκεντρωτικούς μετρητές επισκέψεων, ολοκλήρωσης ερωτηματολογίου, ανοίγματος οδηγιών και επιλογών «Ναι/Όχι» για το αν βοήθησε. Οι μετρητές δεν περιλαμβάνουν απαντήσεις του ερωτηματολογίου ή στοιχεία ταυτότητας. Η ένδειξη online χρησιμοποιεί προσωρινό ανώνυμο αναγνωριστικό. Η Firebase μπορεί να επεξεργαστεί τεχνικά στοιχεία σύνδεσης, όπως τη διεύθυνση IP, για λειτουργία και ασφάλεια.",
  "Αν μας στείλεις email, βλέπουμε τη διεύθυνσή σου και όσα γράφεις. Τα χρησιμοποιούμε μόνο για να σου απαντήσουμε ή να διορθώσουμε το λάθος, και τα σβήνουμε μόλις τελειώσουμε. Μη μας στέλνεις ΑΦΜ, ΑΜΚΑ, κωδικούς ή ιατρικά έγγραφα.": "If you email us, we see your address and what you write. We use it only to reply or to correct the mistake, and we delete it when we are done. Please do not send us your AFM, AMKA, passwords or medical documents.",
  "Αυτή η σελίδα δεν βάζει cookies, διαφημίσεις ή εργαλεία που σε παρακολουθούν. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.": "Η σελίδα δεν δείχνει διαφημίσεις. Μετρά ανώνυμα συγκεντρωτικά τις επισκέψεις και τα πατήματα με τη Firebase, χωρίς να καταγράφει τις απαντήσεις σου στο ερωτηματολόγιο. Η Firebase μπορεί να επεξεργαστεί τεχνικά στοιχεία σύνδεσης, όπως IP, για τη λειτουργία και την ασφάλεια της υπηρεσίας. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Ο πάροχος φιλοξενίας μπορεί να καταγράφει προσωρινά τεχνικά στοιχεία για ασφάλεια.",
  "Αν πιστεύεις ότι παραβιάζονται τα προσωπικά σου δεδομένα, μπορείς να απευθυνθείς στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα, στο": "If you believe your personal data has been misused, you can contact the Hellenic Data Protection Authority at",
  "Τι σημαίνει το αποτέλεσμα": "What the result means",
  "Το αποτέλεσμα είναι μια πρώτη εκτίμηση από λίγες απαντήσεις. Δεν είναι απόφαση, εγγύηση ή νομική και φορολογική συμβουλή. Κάθε παροχή έχει και άλλους όρους, όπως η περιουσία ή τα χρόνια που ζεις στην Ελλάδα. Την απάντηση τη δίνει μόνο η αρμόδια υπηρεσία.": "The result is a first estimate from a few answers. It is not a decision, a guarantee, or legal or tax advice. Each benefit has other conditions too, such as property or how long you have lived in Greece. Only the public service can give you the answer.",
  "Πόσο φρέσκα είναι τα στοιχεία": "How fresh the information is",
  "Τα ελέγξαμε στις": "We checked it on",
  ". Ποσά, όρια και ημερομηνίες αλλάζουν, γι' αυτό επιβεβαίωσέ τα στην επίσημη σελίδα πριν κάνεις αίτηση. Στις οδηγίες κάθε παροχής γράφουμε από πού πήραμε τα στοιχεία.": ". Amounts, limits and dates change, so confirm them on the official page before you apply. Each guide says where we found the information.",
  "Σύνδεσμοι σε άλλες σελίδες": "Links to other sites",
  "Οι σύνδεσμοι οδηγούν σε σελίδες που δεν ελέγχουμε και έχουν δικούς τους όρους. Βάλε τους κωδικούς Taxisnet μόνο σε επίσημη σελίδα του Δημοσίου. Εμείς δεν θα σου τους ζητήσουμε ποτέ.": "Links lead to pages we do not control and which have their own terms. Enter your Taxisnet codes only on an official page of the Greek State. We will never ask you for them.",
  "Πίσω στην εφαρμογή": "Back to the app",
  "Τα στοιχεία ελέγχθηκαν τελευταία φορά στις": "The information was last checked on",
  ". Επιβεβαίωσέ τα στην επίσημη σελίδα.": ". Please confirm it on the official page.",
  "Βρες ποια επιδόματα δικαιούσαι": "Find out which benefits you can get in Greece",
  "Απάντησε σε λίγες απλές ερωτήσεις και δες τι σου ταιριάζει και πώς να το ζητήσεις.": "Answer a few simple questions to see what fits you and how to apply for it.",
  "Δεν ζητάμε όνομα ή ΑΦΜ.": "We don't ask for your name or tax number.",
  "Αναζήτηση χωρίς ερωτήσεις": "Search without questions",
  "Το «Τι δικαιούμαι;» είναι ανεξάρτητη σελίδα και δεν ανήκει στο Δημόσιο. Τα στοιχεία ελέγχθηκαν στις": "\"What am I entitled to?\" is an independent page and does not belong to the Greek State. The information was checked on",
  "και μπορεί να αλλάξουν. Πριν κάνεις αίτηση, δες την επίσημη σελίδα.": "and may change. Before you apply, see the official page.",
  "Οι απαντήσεις σου μένουν μόνο στη συσκευή σου και σβήνουν όταν κλείσεις την καρτέλα.": "Οι απαντήσεις σου μένουν στη συσκευή σου. Μετράμε ανώνυμα μόνο συγκεντρωτικές επισκέψεις και πατήματα, χωρίς να αποθηκεύουμε τις απαντήσεις σου.",
  "Όλες οι παροχές": "All benefits",
  "Πώς ελέγχουμε τα στοιχεία": "How we check the information",
  "Δημιουργία:": "Made by",
  "{0} παροχές ταιριάζουν σε σένα": "{0} benefits match your answers",
  "Αυτοκίνητο": "Car",
  "Υγεία": "Health",
  "Θέλει πληρωμή": "Payment due",
  "Έχω αυτοκίνητο ή μηχανή": "I have a car or motorbike",
  "Έχω παλιό σπίτι, με άδεια έως το 1990": "I own an old home, with a permit up to 1990",
  "Τι λήγει τώρα": "What ends soon",
  "Δες όλες τις προθεσμίες": "See all the deadlines",
  "Σήμερα": "Today",
  "Αύριο": "Tomorrow",
  "Σε {0} ημέρες": "In {0} days",
  "Στείλε τη λίστα": "Send the list",
  "Στείλε τη σε κάποιον δικό σου ή κράτησέ τη για σένα. Στέλνονται μόνο τα θέματα και οι προθεσμίες, όχι οι απαντήσεις σου.": "Send it to someone close to you or keep it for yourself. Only the topics and deadlines are sent, not your answers.",
  "Η λίστα μπορεί να δείχνει κάτι προσωπικό, όπως αναπηρία ή εγκυμοσύνη. Δες τη πρώτα.": "The list may show something personal, such as a disability or pregnancy. Check it first.",
  "Δες τι θα σταλεί": "See what will be sent",
  "Ίσως δικαιούσαι ή σε αφορούν αυτά:": "You may be entitled to these, or they may concern you:",
  "Τώρα κλειστά:": "Closed for now:",
  "Οδηγίες για το καθένα: {0}": "Instructions for each one: {0}",
  "Αποστολή": "Send",
  "Αντιγραφή λίστας": "Copy the list",
  "Δεν έγινε αντιγραφή. Άνοιξε το «Δες τι θα σταλεί» και αντέγραψέ το από εκεί.": "It was not copied. Open “See what will be sent” and copy it from there.",
  "Διάβασέ το μου": "Read it to me",
  "Σταμάτα": "Stop",
  "Η συσκευή σου δεν έχει φωνή για αυτή τη γλώσσα.": "Your device has no voice for this language.",
  "Αυτή η σελίδα δεν βάζει cookies ή διαφημίσεις. Μετράμε πόσοι την ανοίγουν, ποια θέματα διαβάζουν και ποια κουμπιά πατούν, με την υπηρεσία GoatCounter. Η υπηρεσία βλέπει τεχνικά στοιχεία, όπως τον τύπο της συσκευής, τη χώρα και από ποια σελίδα ήρθες, και δηλώνει ότι δεν αποθηκεύει μόνιμα προσωπικά στοιχεία. Οι απαντήσεις σου δεν στέλνονται ποτέ εκεί. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.": "This page sets no cookies and shows no ads. We count how many people open it, which topics they read and which buttons they press, using the GoatCounter service. The service sees technical details, such as the type of device, the country and the page you came from, and states that it does not permanently store personal data. Your answers are never sent there. The rest of solvito.gr has its own policy. The company that hosts the page may keep technical details for a short time, such as the IP address, for security reasons.",
  "Αν πατήσεις «Διάβασέ το μου», το κείμενο των οδηγιών το διαβάζει η φωνή της συσκευής ή του browser σου. Αν στείλεις τη λίστα σου, τη βλέπει όποιος τη λάβει και η εφαρμογή που διάλεξες.": "If you press “Read it to me”, the voice of your device or browser reads the instructions. If you send your list, the person who receives it and the app you chose can see it.",
  "Μεγαλώνω παιδί ως ανάδοχος γονέας": "I am raising a child as a foster parent",
  "Είμαστε ασφαλισμένοι ως αγρότες (πρώην ΟΓΑ)": "We are insured as farmers (former OGA)",
  "Πλήρωσα πρόσφατα έξοδα κηδείας": "I recently paid for a funeral"
 },
 "sq": {
  "Ηλικία": "Mosha",
  "Πόσων χρονών είσαι;": "Sa vjeç jeni?",
  "18 έως 29": "18 deri 29",
  "30 έως 64": "30 deri 64",
  "65 και πάνω": "65 e lart",
  "Εργασία": "Puna",
  "Με τι ασχολείσαι τώρα;": "Me çfarë merreni tani?",
  "Φοιτητής / Φοιτήτρια": "Student / Studente",
  "Μισθωτός / Μισθωτή": "I punësuar / E punësuar",
  "Ελεύθερος επαγγελματίας": "I vetëpunësuar / E vetëpunësuar",
  "Άνεργος / Άνεργη": "I papunë / E papunë",
  "Συνταξιούχος": "Pensionist / Pensioniste",
  "Δεν εργάζομαι": "Nuk punoj",
  "Για παράδειγμα οικιακά, χωρίς κάρτα ανεργίας": "Për shembull amvisë, pa kartë papunësie",
  "Οικογένεια": "Familja",
  "Ποια είναι η οικογενειακή σου κατάσταση;": "Cila është gjendja juaj familjare?",
  "Άγαμος / Άγαμη": "Beqar / Beqare",
  "Επίσης διαζευγμένοι ή σε χηρεία, χωρίς παιδιά": "Edhe të divorcuar ose të ve, pa fëmijë",
  "Έγγαμος / Έγγαμη": "I martuar / E martuar",
  "Ή με σύμφωνο συμβίωσης, χωρίς παιδιά": "Ose me marrëveshje bashkëjetese, pa fëmijë",
  "Με παιδιά": "Me fëmijë",
  "Και για μονογονεϊκές οικογένειες": "Edhe për familje me një prind",
  "Παιδιά": "Fëmijët",
  "Πόσα παιδιά έχεις;": "Sa fëmijë keni?",
  "Μέτρα όσα είναι έως 18 χρονών, ή έως 24 αν σπουδάζουν.": "Numëroni ata deri 18 vjeç, ose deri 24 nëse studiojnë.",
  "1 παιδί": "1 fëmijë",
  "2 παιδιά": "2 fëmijë",
  "3 παιδιά": "3 fëmijë",
  "4 ή περισσότερα παιδιά": "4 ose më shumë fëmijë",
  "Εισόδημα": "Të ardhurat",
  "Πόσα βγάζει όλη η οικογένεια τον χρόνο;": "Sa fiton e gjithë familja në vit?",
  "Βάλε περίπου το ποσό που γράφει το εκκαθαριστικό της εφορίας. Αν είσαι φοιτητής, μέτρα και το εισόδημα των γονιών σου.": "Vendosni afërsisht shumën që shkruan dokumenti i tatimeve (ekkatharistiko). Nëse jeni student, llogaritni edhe të ardhurat e prindërve.",
  "Έως 7.000 €": "Deri 7.000 €",
  "7.001 έως 16.000 €": "7.001 deri 16.000 €",
  "16.001 έως 25.000 €": "16.001 deri 25.000 €",
  "25.001 έως 35.000 €": "25.001 deri 35.000 €",
  "Πάνω από 35.000 €": "Mbi 35.000 €",
  "Κατοικία": "Banesa",
  "Πού μένεις;": "Ku banoni?",
  "Σε ενοίκιο": "Me qira",
  "Σε δικό μου σπίτι": "Në shtëpinë time",
  "Με φιλοξενούν": "Më strehojnë të tjerët",
  "Για παράδειγμα γονείς ή συγγενείς": "Për shembull prindër ose të afërm",
  "Άλλα": "Të tjera",
  "Ισχύει κάτι από αυτά;": "A vlen ndonjë nga këto?",
  "Διάλεξε όσα ταιριάζουν. Η απάντηση μένει μόνο στη συσκευή σου.": "Zgjidhni të gjitha që ju përshtaten. Përgjigjja mbetet vetëm në pajisjen tuaj.",
  "Περιμένουμε μωρό ή έχουμε νεογέννητο": "Presim fëmijë ose kemi një të porsalindur",
  "Έχω παιδί έως 4 χρονών": "Kam fëmijë deri 4 vjeç",
  "Υπάρχει αναπηρία στην οικογένεια": "Ka person me aftësi të kufizuara në familje",
  "Τίποτα από αυτά": "Asnjë nga këto",
  "Στέγαση": "Banimi",
  "Νέοι": "Të rinjtë",
  "Ενέργεια": "Energjia",
  "Αναπηρία": "Aftësia e kufizuar",
  "Διευκολύνσεις": "Shërbime online",
  "Ανοιχτό για αιτήσεις": "Hapur për aplikime",
  "Δίνεται χωρίς αίτηση": "Jepet pa aplikim",
  "Αναμένεται σύντομα": "Pritet së shpejti",
  "Δες αν είναι ανοιχτό": "Shihni nëse është hapur",
  "Έκλεισε προς το παρόν": "Mbyllur për momentin",
  "Έλεγξε την επίσημη σελίδα": "Kontrolloni faqen zyrtare",
  "Κανονικά γράμματα": "Shkronja normale",
  "Μεγάλα γράμματα": "Shkronja të mëdha",
  "Πολύ μεγάλα γράμματα": "Shkronja shumë të mëdha",
  "Τι δικαιούμαι;": "Çfarë më takon?",
  "Μέγεθος γραμμάτων": "Madhësia e shkronjave",
  "Α": "A",
  "Εδώ δεν περιμένεις σε ουρά": "Këtu nuk prisni në radhë",
  "Βήμα": "Hapi",
  "από": "nga",
  "Πίσω": "Kthehu",
  "Πρόοδος ερωτηματολογίου": "Ecuria e pyetësorit",
  "Δες τι δικαιούσαι": "Shihni çfarë mund t'ju takojë",
  "Επόμενο": "Vazhdo",
  "Είσαι κοντά στο όριο εισοδήματος, έλεγξέ το": "Jeni afër kufirit të të ardhurave, kontrollojeni",
  "Προθεσμία:": "Afati:",
  "Δες οδηγίες: {0}": "Shihni udhëzimet: {0}",
  "Δες οδηγίες": "Shihni udhëzimet",
  "{0} παροχές ταιριάζουν σε σένα": "{0} ndihma përputhen me përgjigjet tuaja",
  "Για 1 από αυτές μπορείς": "Për 1 prej tyre mund",
  "Για {0} από αυτές μπορείς": "Për {0} prej tyre mund",
  "να κάνεις αίτηση τώρα. Ξεκίνα από τις πρώτες κάρτες.": "të aplikoni tani. Filloni nga kartat e para.",
  "Οι απαντήσεις σου. Πάτησε για αλλαγή:": "Përgjigjet tuaja. Shtypni një për ta ndryshuar:",
  "Αλλαγή: {0}, {1}": "Ndrysho: {0}, {1}",
  "Το αποτέλεσμα είναι μια πρώτη εκτίμηση. Για κάθε παροχή ελέγχονται και άλλα στοιχεία, όπως τα ακίνητα που έχεις και τα χρόνια που ζεις στην Ελλάδα. Την τελική απάντηση τη δίνει πάντα η υπηρεσία.": "Rezultati është një vlerësim i parë. Për çdo ndihmë kontrollohen edhe të dhëna të tjera, si pronat që keni dhe sa vite jetoni në Greqi. Përgjigjen përfundimtare e jep gjithmonë shërbimi publik.",
  "Ξεκίνα από την αρχή": "Filloni nga e para",
  "Δες όλες τις παροχές": "Shihni të gjitha ndihmat",
  "Ξέρεις τι ψάχνεις;": "E dini çfarë kërkoni?",
  "Βρες το απευθείας, χωρίς ερωτήσεις.": "Gjejeni drejtpërdrejt, pa pyetje.",
  "Αναζήτηση παροχής": "Kërkoni një ndihmë",
  "Π.χ. ενοίκιο, ρεύμα, παιδί": "P.sh. qira, energji, fëmijë",
  "Καθαρισμός αναζήτησης": "Pastro kërkimin",
  "Φίλτρα κατηγορίας": "Filtrat sipas kategorisë",
  "Όλα": "Të gjitha",
  "1 παροχή": "1 ndihmë",
  "{0} παροχές": "{0} ndihma",
  "Μόνο όσες είναι ανοιχτές τώρα": "Vetëm ato që janë hapur tani",
  "Δεν βρήκαμε κάτι με αυτά τα φίλτρα.": "Nuk gjetëm asgjë me këta filtra.",
  "Δοκίμασε μια πιο απλή λέξη ή δες όλες τις παροχές.": "Provoni një fjalë më të thjeshtë ose shihni të gjitha ndihmat.",
  "Καθαρισμός φίλτρων": "Pastro filtrat",
  "Τα στοιχεία ελέγχθηκαν στις": "Të dhënat u kontrolluan më",
  "Κλείσιμο οδηγιών": "Mbyll udhëzimet",
  "Τι είναι με απλά λόγια": "Çfarë është, me fjalë të thjeshta",
  "Για ποιον είναι": "Për kë është",
  "Τι θα χρειαστείς": "Çfarë do t'ju duhet",
  "Τα έχεις όλα": "I keni të gjitha",
  "{0} από {1} έτοιμα": "{0} nga {1} gati",
  "Βήμα βήμα": "Hap pas hapi",
  "Καλό να ξέρεις:": "Mirë ta dini:",
  "Εκτύπωση": "Printo",
  " και υπενθύμιση": " dhe kujtesë",
  "Λάθος στο: {0}": "Gabim te: {0}",
  "Βρήκες λάθος;": "Gjetët një gabim?",
  "Έλεγχος στοιχείων στις": "Të dhënat u kontrolluan më",
  ". Πηγή:": ". Burimi:",
  "Μετάβαση στην επίσημη αίτηση": "Shkoni te aplikimi zyrtar",
  "Μετάβαση στην επίσημη σελίδα": "Shkoni te faqja zyrtare",
  "Δες ποια επιδόματα μπορεί να δικαιούσαι, με λίγες απλές ερωτήσεις: {0}": "Shihni cilat ndihma mund t'ju takojnë në Greqi, me pak pyetje të thjeshta: {0}",
  "Η κοινοποίηση θα δουλέψει μόλις η σελίδα ανέβει στη δική της διεύθυνση.": "Shpërndarja do të funksionojë kur faqja të jetë online në adresën e saj.",
  "Αντιγράφηκε. Κάνε επικόλληση όπου θέλεις.": "U kopjua. Ngjiteni ku të doni.",
  "Αντέγραψε τη διεύθυνση: {0}": "Kopjoni adresën: {0}",
  "Ξέρεις κάποιον που του χρειάζεται;": "Njihni dikë që i duhet?",
  "Στείλε του τη σελίδα. Οι δικές σου απαντήσεις δεν στέλνονται.": "Dërgojani faqen. Përgjigjet tuaja nuk dërgohen.",
  "Αντιγραφή": "Kopjo",
  "Δυσκολεύεσαι με τον υπολογιστή;": "E keni të vështirë me kompjuterin?",
  "Μπορείς να βρεις άνθρωπο να σε βοηθήσει, δωρεάν.": "Mund të gjeni dikë që t'ju ndihmojë, falas.",
  "Κέντρο Κοινότητας του δήμου σου:": "Qendra e Komunitetit (Kentro Koinotitas) e bashkisë suaj:",
  "κάνουν μαζί σου αιτήσεις για επιδόματα.": "plotësojnë bashkë me ju aplikimet për ndihma.",
  "ΚΕΠ:": "KEP (Qendra e Shërbimit të Qytetarëve):",
  "για έγγραφα, βεβαιώσεις και εξουσιοδοτήσεις.": "për dokumente, vërtetime dhe autorizime.",
  "Τηλέφωνο": "Telefoni",
  "για ερωτήσεις προς ΕΦΚΑ, ΔΥΠΑ και ΟΠΕΚΑ, χωρίς χρέωση.": "për pyetje drejtuar EFKA, DYPA dhe OPEKA, pa pagesë.",
  "Απόρρητο και όροι χρήσης": "Privatësia dhe kushtet e përdorimit",
  "Τελευταία ενημέρωση:": "Përditësimi i fundit:",
  "Ποιοι είμαστε": "Kush jemi",
  "Το «Τι δικαιούμαι;» είναι ιδιωτική, ανεξάρτητη σελίδα ενημέρωσης. Δεν ανήκει στο Δημόσιο, στο gov.gr, στον ΟΠΕΚΑ, στη ΔΥΠΑ ή στην ΑΑΔΕ και δεν συνεργάζεται με αυτούς.": "\"Çfarë më takon?\" është një faqe informuese private dhe e pavarur. Nuk i përket shtetit grek, gov.gr, OPEKA, DYPA ose AADE dhe nuk bashkëpunon me ta.",
  "Υπεύθυνος:": "Përgjegjës:",
  ". Επικοινωνία:": ". Kontakti:",
  "Τα στοιχεία του υπευθύνου θα συμπληρωθούν πριν ανοίξει η σελίδα στο κοινό.": "Të dhënat e përgjegjësit do të plotësohen para se faqja të hapet për publikun.",
  "Ποια στοιχεία σου κρατάμε": "Çfarë të dhënash mbajmë",
  "Η εφαρμογή δεν κρατά κανένα. Δεν ζητάμε όνομα, ΑΦΜ, ΑΜΚΑ, email ή τηλέφωνο. Οι απαντήσεις σου, μαζί με όσα λες για εγκυμοσύνη ή αναπηρία, και όσα τσεκάρεις μένουν μόνο στη δική σου συσκευή, για να μη χαθούν αν ανανεώσεις τη σελίδα. Σβήνουν όταν κλείσεις την καρτέλα και δεν στέλνονται σε εμάς.": "Aplikacioni nuk mban asnjë. Nuk kërkojmë emër, numër tatimor (AFM), AMKA, email ose telefon. Përgjigjet tuaja, bashkë me çfarë thoni për shtatzëninë ose aftësinë e kufizuar, dhe gjithçka që shënoni mbeten vetëm në pajisjen tuaj, që të mos humbasin nëse rifreskoni faqen. Fshihen kur mbyllni skedën dhe nuk na dërgohen neve.",
  "Αν μας στείλεις email, βλέπουμε τη διεύθυνσή σου και όσα γράφεις. Τα χρησιμοποιούμε μόνο για να σου απαντήσουμε ή να διορθώσουμε το λάθος, και τα σβήνουμε μόλις τελειώσουμε. Μη μας στέλνεις ΑΦΜ, ΑΜΚΑ, κωδικούς ή ιατρικά έγγραφα.": "Nëse na dërgoni email, shohim adresën tuaj dhe çfarë shkruani. I përdorim vetëm për t'ju përgjigjur ose për të korrigjuar gabimin dhe i fshijmë sapo të mbarojmë. Mos na dërgoni AFM, AMKA, fjalëkalime ose dokumente mjekësore.",
  "Αυτή η σελίδα δεν βάζει cookies, διαφημίσεις ή εργαλεία που σε παρακολουθούν. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.": "Kjo faqe nuk vendos cookies, reklama ose mjete që ju gjurmojnë. Pjesa tjetër e solvito.gr ka politikën e vet. Kompania që strehon faqen mund të ruajë për pak kohë të dhëna teknike, si adresa IP, për arsye sigurie.",
  "Αν πιστεύεις ότι παραβιάζονται τα προσωπικά σου δεδομένα, μπορείς να απευθυνθείς στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα, στο": "Nëse mendoni se të dhënat tuaja personale janë keqpërdorur, mund t'i drejtoheni Autoritetit grek për Mbrojtjen e të Dhënave Personale, te",
  "Τι σημαίνει το αποτέλεσμα": "Çfarë do të thotë rezultati",
  "Το αποτέλεσμα είναι μια πρώτη εκτίμηση από λίγες απαντήσεις. Δεν είναι απόφαση, εγγύηση ή νομική και φορολογική συμβουλή. Κάθε παροχή έχει και άλλους όρους, όπως η περιουσία ή τα χρόνια που ζεις στην Ελλάδα. Την απάντηση τη δίνει μόνο η αρμόδια υπηρεσία.": "Rezultati është një vlerësim i parë nga pak përgjigje. Nuk është vendim, garanci ose këshillë ligjore apo tatimore. Çdo ndihmë ka edhe kushte të tjera, si prona ose vitet që jetoni në Greqi. Përgjigjen e jep vetëm shërbimi publik përkatës.",
  "Πόσο φρέσκα είναι τα στοιχεία": "Sa të reja janë të dhënat",
  "Τα ελέγξαμε στις": "I kontrolluam më",
  ". Ποσά, όρια και ημερομηνίες αλλάζουν, γι' αυτό επιβεβαίωσέ τα στην επίσημη σελίδα πριν κάνεις αίτηση. Στις οδηγίες κάθε παροχής γράφουμε από πού πήραμε τα στοιχεία.": ". Shumat, kufijtë dhe datat ndryshojnë, prandaj konfirmojini në faqen zyrtare para se të aplikoni. Te udhëzimet e çdo ndihme shkruajmë nga i morëm të dhënat.",
  "Σύνδεσμοι σε άλλες σελίδες": "Lidhje me faqe të tjera",
  "Οι σύνδεσμοι οδηγούν σε σελίδες που δεν ελέγχουμε και έχουν δικούς τους όρους. Βάλε τους κωδικούς Taxisnet μόνο σε επίσημη σελίδα του Δημοσίου. Εμείς δεν θα σου τους ζητήσουμε ποτέ.": "Lidhjet çojnë në faqe që nuk i kontrollojmë dhe që kanë kushtet e tyre. Vendosni kodet Taxisnet vetëm në një faqe zyrtare të shtetit grek. Ne nuk do t'jua kërkojmë kurrë.",
  "Πίσω στην εφαρμογή": "Kthehu te aplikacioni",
  "Τα στοιχεία ελέγχθηκαν τελευταία φορά στις": "Të dhënat u kontrolluan për herë të fundit më",
  ". Επιβεβαίωσέ τα στην επίσημη σελίδα.": ". Konfirmojini në faqen zyrtare.",
  "Βρες ποια επιδόματα δικαιούσαι": "Gjeni cilat ndihma ju takojnë në Greqi",
  "Απάντησε σε λίγες απλές ερωτήσεις και δες τι σου ταιριάζει και πώς να το ζητήσεις.": "Përgjigjuni disa pyetjeve të thjeshta dhe shihni çfarë ju përshtatet dhe si ta kërkoni.",
  "Δεν ζητάμε όνομα ή ΑΦΜ.": "Nuk kërkojmë emër ose numër tatimor (AFM).",
  "Αναζήτηση χωρίς ερωτήσεις": "Kërkim pa pyetje",
  "Το «Τι δικαιούμαι;» είναι ανεξάρτητη σελίδα και δεν ανήκει στο Δημόσιο. Τα στοιχεία ελέγχθηκαν στις": "\"Çfarë më takon?\" është një faqe e pavarur dhe nuk i përket shtetit grek. Të dhënat u kontrolluan më",
  "και μπορεί να αλλάξουν. Πριν κάνεις αίτηση, δες την επίσημη σελίδα.": "dhe mund të ndryshojnë. Para se të aplikoni, shihni faqen zyrtare.",
  "Οι απαντήσεις σου μένουν μόνο στη συσκευή σου και σβήνουν όταν κλείσεις την καρτέλα.": "Përgjigjet tuaja mbeten vetëm në pajisjen tuaj dhe fshihen kur mbyllni skedën.",
  "Όλες οι παροχές": "Të gjitha ndihmat",
  "Πώς ελέγχουμε τα στοιχεία": "Si i kontrollojmë të dhënat",
  "Δημιουργία:": "Krijuar nga",
  "NOTE": "Ky përkthim nuk është kontrolluar ende nga një folës i shqipes. Nëse ka ndryshime, vlen teksti greqisht dhe faqja zyrtare.",
  "Αυτοκίνητο": "Makina",
  "Υγεία": "Shëndeti",
  "Θέλει πληρωμή": "Duhet pagesë",
  "Έχω αυτοκίνητο ή μηχανή": "Kam makinë ose motor",
  "Έχω παλιό σπίτι, με άδεια έως το 1990": "Kam shtëpi të vjetër, me leje deri në 1990",
  "Τι λήγει τώρα": "Çfarë mbaron së shpejti",
  "Δες όλες τις προθεσμίες": "Shihni të gjitha afatet",
  "Σήμερα": "Sot",
  "Αύριο": "Nesër",
  "Σε {0} ημέρες": "Edhe {0} ditë",
  "Στείλε τη λίστα": "Dërgoni listën",
  "Στείλε τη σε κάποιον δικό σου ή κράτησέ τη για σένα. Στέλνονται μόνο τα θέματα και οι προθεσμίες, όχι οι απαντήσεις σου.": "Dërgojani dikujt të afërt ose mbajeni për vete. Dërgohen vetëm temat dhe afatet, jo përgjigjet tuaja.",
  "Η λίστα μπορεί να δείχνει κάτι προσωπικό, όπως αναπηρία ή εγκυμοσύνη. Δες τη πρώτα.": "Lista mund të tregojë diçka personale, si aftësi të kufizuar ose shtatzëni. Shiheni më parë.",
  "Δες τι θα σταλεί": "Shihni çfarë do të dërgohet",
  "Ίσως δικαιούσαι ή σε αφορούν αυτά:": "Këto mund t'ju takojnë ose t'ju interesojnë:",
  "Τώρα κλειστά:": "Tani të mbyllura:",
  "Οδηγίες για το καθένα: {0}": "Udhëzime për secilën: {0}",
  "Αποστολή": "Dërgo",
  "Αντιγραφή λίστας": "Kopjoni listën",
  "Δεν έγινε αντιγραφή. Άνοιξε το «Δες τι θα σταλεί» και αντέγραψέ το από εκεί.": "Nuk u kopjua. Hapni «Shihni çfarë do të dërgohet» dhe kopjojeni nga atje.",
  "Διάβασέ το μου": "Ma lexo",
  "Σταμάτα": "Ndalo",
  "Η συσκευή σου δεν έχει φωνή για αυτή τη γλώσσα.": "Pajisja juaj nuk ka zë për këtë gjuhë.",
  "Αυτή η σελίδα δεν βάζει cookies ή διαφημίσεις. Μετράμε πόσοι την ανοίγουν, ποια θέματα διαβάζουν και ποια κουμπιά πατούν, με την υπηρεσία GoatCounter. Η υπηρεσία βλέπει τεχνικά στοιχεία, όπως τον τύπο της συσκευής, τη χώρα και από ποια σελίδα ήρθες, και δηλώνει ότι δεν αποθηκεύει μόνιμα προσωπικά στοιχεία. Οι απαντήσεις σου δεν στέλνονται ποτέ εκεί. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.": "Kjo faqe nuk vendos cookies dhe nuk ka reklama. Numërojmë sa persona e hapin, cilat tema lexojnë dhe cilat butona shtypin, me shërbimin GoatCounter. Shërbimi sheh të dhëna teknike, si lloji i pajisjes, shteti dhe faqja nga erdhët, dhe deklaron se nuk ruan përgjithmonë të dhëna personale. Përgjigjet tuaja nuk dërgohen kurrë atje. Pjesa tjetër e solvito.gr ka politikën e vet. Kompania që e strehon faqen mund të regjistrojë për pak kohë të dhëna teknike, si adresa IP, për arsye sigurie.",
  "Αν πατήσεις «Διάβασέ το μου», το κείμενο των οδηγιών το διαβάζει η φωνή της συσκευής ή του browser σου. Αν στείλεις τη λίστα σου, τη βλέπει όποιος τη λάβει και η εφαρμογή που διάλεξες.": "Nëse shtypni «Ma lexo», udhëzimet i lexon zëri i pajisjes ose i browser-it tuaj. Nëse dërgoni listën, e sheh ai që e merr dhe aplikacioni që zgjodhët.",
  "Μεγαλώνω παιδί ως ανάδοχος γονέας": "Rris një fëmijë si prind kujdestar",
  "Είμαστε ασφαλισμένοι ως αγρότες (πρώην ΟΓΑ)": "Jemi të siguruar si fermerë (ish-OGA)",
  "Πλήρωσα πρόσφατα έξοδα κηδείας": "Kam paguar së fundi shpenzime varrimi"
 },
 "ru": {
  "Ηλικία": "Возраст",
  "Πόσων χρονών είσαι;": "Сколько вам лет?",
  "18 έως 29": "От 18 до 29",
  "30 έως 64": "От 30 до 64",
  "65 και πάνω": "65 и старше",
  "Εργασία": "Работа",
  "Με τι ασχολείσαι τώρα;": "Чем вы сейчас занимаетесь?",
  "Φοιτητής / Φοιτήτρια": "Студент / Студентка",
  "Μισθωτός / Μισθωτή": "Работаю по найму",
  "Ελεύθερος επαγγελματίας": "Работаю на себя",
  "Άνεργος / Άνεργη": "Безработный / Безработная",
  "Συνταξιούχος": "Пенсионер / Пенсионерка",
  "Δεν εργάζομαι": "Не работаю",
  "Για παράδειγμα οικιακά, χωρίς κάρτα ανεργίας": "Например, веду домашнее хозяйство, без карты безработного",
  "Οικογένεια": "Семья",
  "Ποια είναι η οικογενειακή σου κατάσταση;": "Какое у вас семейное положение?",
  "Άγαμος / Άγαμη": "Не в браке",
  "Επίσης διαζευγμένοι ή σε χηρεία, χωρίς παιδιά": "Также в разводе или вдовстве, без детей",
  "Έγγαμος / Έγγαμη": "В браке",
  "Ή με σύμφωνο συμβίωσης, χωρίς παιδιά": "Или в гражданском партнёрстве, без детей",
  "Με παιδιά": "С детьми",
  "Και για μονογονεϊκές οικογένειες": "Также для семей с одним родителем",
  "Παιδιά": "Дети",
  "Πόσα παιδιά έχεις;": "Сколько у вас детей?",
  "Μέτρα όσα είναι έως 18 χρονών, ή έως 24 αν σπουδάζουν.": "Считайте детей до 18 лет или до 24 лет, если они учатся.",
  "1 παιδί": "1 ребёнок",
  "2 παιδιά": "2 детей",
  "3 παιδιά": "3 детей",
  "4 ή περισσότερα παιδιά": "4 или больше детей",
  "Εισόδημα": "Доход",
  "Πόσα βγάζει όλη η οικογένεια τον χρόνο;": "Сколько вся семья зарабатывает в год?",
  "Βάλε περίπου το ποσό που γράφει το εκκαθαριστικό της εφορίας. Αν είσαι φοιτητής, μέτρα και το εισόδημα των γονιών σου.": "Укажите примерно сумму из налогового расчёта (ekkatharistiko). Если вы студент, учитывайте и доход родителей.",
  "Έως 7.000 €": "До 7 000 €",
  "7.001 έως 16.000 €": "От 7 001 до 16 000 €",
  "16.001 έως 25.000 €": "От 16 001 до 25 000 €",
  "25.001 έως 35.000 €": "От 25 001 до 35 000 €",
  "Πάνω από 35.000 €": "Больше 35 000 €",
  "Κατοικία": "Жильё",
  "Πού μένεις;": "Где вы живёте?",
  "Σε ενοίκιο": "Снимаю жильё",
  "Σε δικό μου σπίτι": "В собственном доме",
  "Με φιλοξενούν": "Живу у других",
  "Για παράδειγμα γονείς ή συγγενείς": "Например, у родителей или родственников",
  "Άλλα": "Другое",
  "Ισχύει κάτι από αυτά;": "Относится ли к вам что-то из этого?",
  "Διάλεξε όσα ταιριάζουν. Η απάντηση μένει μόνο στη συσκευή σου.": "Выберите всё, что подходит. Ответ остаётся только на вашем устройстве.",
  "Περιμένουμε μωρό ή έχουμε νεογέννητο": "Мы ждём ребёнка или у нас новорождённый",
  "Έχω παιδί έως 4 χρονών": "У меня есть ребёнок до 4 лет",
  "Υπάρχει αναπηρία στην οικογένεια": "В семье есть человек с инвалидностью",
  "Τίποτα από αυτά": "Ничего из этого",
  "Στέγαση": "Жильё",
  "Νέοι": "Молодёжь",
  "Ενέργεια": "Энергия",
  "Αναπηρία": "Инвалидность",
  "Διευκολύνσεις": "Онлайн-услуги",
  "Ανοιχτό για αιτήσεις": "Приём заявлений открыт",
  "Δίνεται χωρίς αίτηση": "Выплачивается без заявления",
  "Αναμένεται σύντομα": "Скоро ожидается",
  "Δες αν είναι ανοιχτό": "Проверьте, открыт ли приём",
  "Έκλεισε προς το παρόν": "Сейчас закрыто",
  "Έλεγξε την επίσημη σελίδα": "Проверьте официальную страницу",
  "Κανονικά γράμματα": "Обычный шрифт",
  "Μεγάλα γράμματα": "Крупный шрифт",
  "Πολύ μεγάλα γράμματα": "Очень крупный шрифт",
  "Τι δικαιούμαι;": "Что мне положено?",
  "Μέγεθος γραμμάτων": "Размер шрифта",
  "Α": "А",
  "Εδώ δεν περιμένεις σε ουρά": "Здесь нет очереди",
  "Βήμα": "Шаг",
  "από": "из",
  "Πίσω": "Назад",
  "Πρόοδος ερωτηματολογίου": "Ход опроса",
  "Δες τι δικαιούσαι": "Посмотреть, что вам может быть положено",
  "Επόμενο": "Далее",
  "Είσαι κοντά στο όριο εισοδήματος, έλεγξέ το": "Ваш доход близок к пределу, проверьте условия",
  "Προθεσμία:": "Срок:",
  "Δες οδηγίες: {0}": "Смотреть инструкцию: {0}",
  "Δες οδηγίες": "Смотреть инструкцию",
  "{0} παροχές ταιριάζουν σε σένα": "Вам могут подойти пособия и льготы: {0}",
  "Για 1 από αυτές μπορείς": "На 1 из них можно",
  "Για {0} από αυτές μπορείς": "На {0} из них можно",
  "να κάνεις αίτηση τώρα. Ξεκίνα από τις πρώτες κάρτες.": "подать заявление сейчас. Начните с первых карточек.",
  "Οι απαντήσεις σου. Πάτησε για αλλαγή:": "Ваши ответы. Нажмите, чтобы изменить:",
  "Αλλαγή: {0}, {1}": "Изменить: {0}, {1}",
  "Το αποτέλεσμα είναι μια πρώτη εκτίμηση. Για κάθε παροχή ελέγχονται και άλλα στοιχεία, όπως τα ακίνητα που έχεις και τα χρόνια που ζεις στην Ελλάδα. Την τελική απάντηση τη δίνει πάντα η υπηρεσία.": "Это предварительная оценка. Для каждого пособия проверяют и другие условия, например вашу недвижимость и сколько лет вы живёте в Греции. Окончательный ответ всегда даёт государственная служба.",
  "Ξεκίνα από την αρχή": "Начать сначала",
  "Δες όλες τις παροχές": "Показать все пособия",
  "Ξέρεις τι ψάχνεις;": "Знаете, что ищете?",
  "Βρες το απευθείας, χωρίς ερωτήσεις.": "Найдите сразу, без вопросов.",
  "Αναζήτηση παροχής": "Поиск пособия",
  "Π.χ. ενοίκιο, ρεύμα, παιδί": "Например: аренда, свет, ребёнок",
  "Καθαρισμός αναζήτησης": "Очистить поиск",
  "Φίλτρα κατηγορίας": "Фильтры по категориям",
  "Όλα": "Все",
  "1 παροχή": "1 пособие",
  "{0} παροχές": "Пособий и льгот: {0}",
  "Μόνο όσες είναι ανοιχτές τώρα": "Только открытые сейчас",
  "Δεν βρήκαμε κάτι με αυτά τα φίλτρα.": "С такими фильтрами ничего не найдено.",
  "Δοκίμασε μια πιο απλή λέξη ή δες όλες τις παροχές.": "Попробуйте слово попроще или посмотрите все пособия.",
  "Καθαρισμός φίλτρων": "Сбросить фильтры",
  "Τα στοιχεία ελέγχθηκαν στις": "Данные проверены",
  "Κλείσιμο οδηγιών": "Закрыть инструкцию",
  "Τι είναι με απλά λόγια": "Что это, простыми словами",
  "Για ποιον είναι": "Для кого",
  "Τι θα χρειαστείς": "Что понадобится",
  "Τα έχεις όλα": "У вас всё готово",
  "{0} από {1} έτοιμα": "Готово: {0} из {1}",
  "Βήμα βήμα": "Шаг за шагом",
  "Καλό να ξέρεις:": "Полезно знать:",
  "Εκτύπωση": "Печать",
  " και υπενθύμιση": " и напоминание",
  "Λάθος στο: {0}": "Ошибка в: {0}",
  "Βρήκες λάθος;": "Нашли ошибку?",
  "Έλεγχος στοιχείων στις": "Данные проверены",
  ". Πηγή:": ". Источник:",
  "Μετάβαση στην επίσημη αίτηση": "Перейти к официальному заявлению",
  "Μετάβαση στην επίσημη σελίδα": "Перейти на официальную страницу",
  "Δες ποια επιδόματα μπορεί να δικαιούσαι, με λίγες απλές ερωτήσεις: {0}": "Узнайте, какие пособия в Греции вам могут быть положены, с помощью нескольких простых вопросов: {0}",
  "Η κοινοποίηση θα δουλέψει μόλις η σελίδα ανέβει στη δική της διεύθυνση.": "Отправка заработает, когда страница будет опубликована по своему адресу.",
  "Αντιγράφηκε. Κάνε επικόλληση όπου θέλεις.": "Скопировано. Вставьте, куда хотите.",
  "Αντέγραψε τη διεύθυνση: {0}": "Скопируйте адрес: {0}",
  "Ξέρεις κάποιον που του χρειάζεται;": "Знаете, кому это нужно?",
  "Στείλε του τη σελίδα. Οι δικές σου απαντήσεις δεν στέλνονται.": "Отправьте ему страницу. Ваши ответы не отправляются.",
  "Αντιγραφή": "Копировать",
  "Δυσκολεύεσαι με τον υπολογιστή;": "Трудно пользоваться компьютером?",
  "Μπορείς να βρεις άνθρωπο να σε βοηθήσει, δωρεάν.": "Вам может бесплатно помочь специалист.",
  "Κέντρο Κοινότητας του δήμου σου:": "Общественный центр (Kentro Koinotitas) вашего муниципалитета:",
  "κάνουν μαζί σου αιτήσεις για επιδόματα.": "помогают заполнить заявления на пособия.",
  "ΚΕΠ:": "KEP (Центр обслуживания граждан):",
  "για έγγραφα, βεβαιώσεις και εξουσιοδοτήσεις.": "для документов, справок и доверенностей.",
  "Τηλέφωνο": "Телефон",
  "για ερωτήσεις προς ΕΦΚΑ, ΔΥΠΑ και ΟΠΕΚΑ, χωρίς χρέωση.": "для вопросов в EFKA, DYPA и OPEKA, бесплатно.",
  "Απόρρητο και όροι χρήσης": "Ваши данные и условия",
  "Τελευταία ενημέρωση:": "Последнее обновление:",
  "Ποιοι είμαστε": "Кто мы",
  "Το «Τι δικαιούμαι;» είναι ιδιωτική, ανεξάρτητη σελίδα ενημέρωσης. Δεν ανήκει στο Δημόσιο, στο gov.gr, στον ΟΠΕΚΑ, στη ΔΥΠΑ ή στην ΑΑΔΕ και δεν συνεργάζεται με αυτούς.": "«Что мне положено?» — частная независимая информационная страница. Она не принадлежит греческому государству, gov.gr, OPEKA, DYPA или AADE и не сотрудничает с ними.",
  "Υπεύθυνος:": "Ответственный:",
  ". Επικοινωνία:": ". Контакт:",
  "Τα στοιχεία του υπευθύνου θα συμπληρωθούν πριν ανοίξει η σελίδα στο κοινό.": "Данные ответственного лица будут указаны до открытия страницы для публики.",
  "Ποια στοιχεία σου κρατάμε": "Какие данные мы храним",
  "Η εφαρμογή δεν κρατά κανένα. Δεν ζητάμε όνομα, ΑΦΜ, ΑΜΚΑ, email ή τηλέφωνο. Οι απαντήσεις σου, μαζί με όσα λες για εγκυμοσύνη ή αναπηρία, και όσα τσεκάρεις μένουν μόνο στη δική σου συσκευή, για να μη χαθούν αν ανανεώσεις τη σελίδα. Σβήνουν όταν κλείσεις την καρτέλα και δεν στέλνονται σε εμάς.": "Приложение не хранит никаких данных. Мы не спрашиваем имя, налоговый номер (AFM), AMKA, email или телефон. Ваши ответы, в том числе о беременности или инвалидности, и ваши отметки остаются только на вашем устройстве, чтобы не пропасть при обновлении страницы. Они удаляются, когда вы закрываете вкладку, и нам не отправляются.",
  "Αν μας στείλεις email, βλέπουμε τη διεύθυνσή σου και όσα γράφεις. Τα χρησιμοποιούμε μόνο για να σου απαντήσουμε ή να διορθώσουμε το λάθος, και τα σβήνουμε μόλις τελειώσουμε. Μη μας στέλνεις ΑΦΜ, ΑΜΚΑ, κωδικούς ή ιατρικά έγγραφα.": "Если вы напишете нам письмо, мы увидим ваш адрес и текст. Мы используем их только для ответа или исправления ошибки и удаляем, когда закончим. Не присылайте нам AFM, AMKA, пароли или медицинские документы.",
  "Αυτή η σελίδα δεν βάζει cookies, διαφημίσεις ή εργαλεία που σε παρακολουθούν. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.": "Эта страница не ставит cookies, рекламу или средства слежения. У остальной части solvito.gr своя политика. Компания, на серверах которой размещена страница, может недолго хранить технические данные, например IP-адрес, в целях безопасности.",
  "Αν πιστεύεις ότι παραβιάζονται τα προσωπικά σου δεδομένα, μπορείς να απευθυνθείς στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα, στο": "Если вы считаете, что ваши персональные данные используются неправильно, вы можете обратиться в греческое Управление по защите персональных данных:",
  "Τι σημαίνει το αποτέλεσμα": "Что означает результат",
  "Το αποτέλεσμα είναι μια πρώτη εκτίμηση από λίγες απαντήσεις. Δεν είναι απόφαση, εγγύηση ή νομική και φορολογική συμβουλή. Κάθε παροχή έχει και άλλους όρους, όπως η περιουσία ή τα χρόνια που ζεις στην Ελλάδα. Την απάντηση τη δίνει μόνο η αρμόδια υπηρεσία.": "Это предварительная оценка по нескольким ответам. Это не решение, не гарантия и не юридическая или налоговая консультация. У каждого пособия есть и другие условия, например имущество или срок проживания в Греции. Ответ даёт только соответствующая служба.",
  "Πόσο φρέσκα είναι τα στοιχεία": "Насколько свежие данные",
  "Τα ελέγξαμε στις": "Мы проверили их",
  ". Ποσά, όρια και ημερομηνίες αλλάζουν, γι' αυτό επιβεβαίωσέ τα στην επίσημη σελίδα πριν κάνεις αίτηση. Στις οδηγίες κάθε παροχής γράφουμε από πού πήραμε τα στοιχεία.": ". Суммы, пределы и даты меняются, поэтому перед подачей заявления проверьте их на официальной странице. В инструкции к каждому пособию указано, откуда взяты данные.",
  "Σύνδεσμοι σε άλλες σελίδες": "Ссылки на другие сайты",
  "Οι σύνδεσμοι οδηγούν σε σελίδες που δεν ελέγχουμε και έχουν δικούς τους όρους. Βάλε τους κωδικούς Taxisnet μόνο σε επίσημη σελίδα του Δημοσίου. Εμείς δεν θα σου τους ζητήσουμε ποτέ.": "Ссылки ведут на страницы, которые мы не контролируем и у которых свои условия. Вводите коды Taxisnet только на официальной странице греческого государства. Мы никогда их у вас не попросим.",
  "Πίσω στην εφαρμογή": "Назад в приложение",
  "Τα στοιχεία ελέγχθηκαν τελευταία φορά στις": "Данные последний раз проверены",
  ". Επιβεβαίωσέ τα στην επίσημη σελίδα.": ". Проверьте их на официальной странице.",
  "Βρες ποια επιδόματα δικαιούσαι": "Узнайте, какие пособия вам положены в Греции",
  "Απάντησε σε λίγες απλές ερωτήσεις και δες τι σου ταιριάζει και πώς να το ζητήσεις.": "Ответьте на несколько простых вопросов и узнайте, что вам подходит и как это получить.",
  "Δεν ζητάμε όνομα ή ΑΦΜ.": "Мы не спрашиваем имя или налоговый номер (AFM).",
  "Αναζήτηση χωρίς ερωτήσεις": "Поиск без вопросов",
  "Το «Τι δικαιούμαι;» είναι ανεξάρτητη σελίδα και δεν ανήκει στο Δημόσιο. Τα στοιχεία ελέγχθηκαν στις": "«Что мне положено?» — независимая страница, не принадлежащая греческому государству. Данные проверены",
  "και μπορεί να αλλάξουν. Πριν κάνεις αίτηση, δες την επίσημη σελίδα.": "и могут измениться. Перед подачей заявления посмотрите официальную страницу.",
  "Οι απαντήσεις σου μένουν μόνο στη συσκευή σου και σβήνουν όταν κλείσεις την καρτέλα.": "Ваши ответы остаются только на вашем устройстве и удаляются, когда вы закрываете вкладку.",
  "Όλες οι παροχές": "Все пособия и льготы",
  "Πώς ελέγχουμε τα στοιχεία": "Как мы проверяем данные",
  "Δημιουργία:": "Создано:",
  "NOTE": "Этот перевод ещё не проверен носителем русского языка. Если есть расхождения, правильными считаются греческий текст и официальная страница.",
  "Αυτοκίνητο": "Автомобиль",
  "Υγεία": "Здоровье",
  "Θέλει πληρωμή": "Нужно оплатить",
  "Έχω αυτοκίνητο ή μηχανή": "У меня есть машина или мотоцикл",
  "Έχω παλιό σπίτι, με άδεια έως το 1990": "У меня есть старое жильё с разрешением до 1990 года",
  "Τι λήγει τώρα": "Что скоро заканчивается",
  "Δες όλες τις προθεσμίες": "Посмотреть все сроки",
  "Σήμερα": "Сегодня",
  "Αύριο": "Завтра",
  "Σε {0} ημέρες": "Осталось дней: {0}",
  "Στείλε τη λίστα": "Отправить список",
  "Στείλε τη σε κάποιον δικό σου ή κράτησέ τη για σένα. Στέλνονται μόνο τα θέματα και οι προθεσμίες, όχι οι απαντήσεις σου.": "Отправьте его близкому человеку или сохраните для себя. Отправляются только темы и сроки, но не ваши ответы.",
  "Η λίστα μπορεί να δείχνει κάτι προσωπικό, όπως αναπηρία ή εγκυμοσύνη. Δες τη πρώτα.": "Список может показать что-то личное, например инвалидность или беременность. Сначала посмотрите его.",
  "Δες τι θα σταλεί": "Посмотреть, что будет отправлено",
  "Ίσως δικαιούσαι ή σε αφορούν αυτά:": "Вам может быть положено или полезно следующее:",
  "Τώρα κλειστά:": "Сейчас закрыто:",
  "Οδηγίες για το καθένα: {0}": "Инструкции по каждому пункту: {0}",
  "Αποστολή": "Отправить",
  "Αντιγραφή λίστας": "Скопировать список",
  "Δεν έγινε αντιγραφή. Άνοιξε το «Δες τι θα σταλεί» και αντέγραψέ το από εκεί.": "Не удалось скопировать. Откройте «Посмотреть, что будет отправлено» и скопируйте оттуда.",
  "Διάβασέ το μου": "Прочитать вслух",
  "Σταμάτα": "Остановить",
  "Η συσκευή σου δεν έχει φωνή για αυτή τη γλώσσα.": "На вашем устройстве нет голоса для этого языка.",
  "Αυτή η σελίδα δεν βάζει cookies ή διαφημίσεις. Μετράμε πόσοι την ανοίγουν, ποια θέματα διαβάζουν και ποια κουμπιά πατούν, με την υπηρεσία GoatCounter. Η υπηρεσία βλέπει τεχνικά στοιχεία, όπως τον τύπο της συσκευής, τη χώρα και από ποια σελίδα ήρθες, και δηλώνει ότι δεν αποθηκεύει μόνιμα προσωπικά στοιχεία. Οι απαντήσεις σου δεν στέλνονται ποτέ εκεί. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.": "Эта страница не использует cookies и не показывает рекламу. Мы считаем, сколько людей её открывают, какие темы читают и какие кнопки нажимают, с помощью сервиса GoatCounter. Сервис видит технические данные, например тип устройства, страну и страницу, с которой вы пришли, и заявляет, что не хранит личные данные постоянно. Ваши ответы туда никогда не отправляются. У остальной части solvito.gr своя политика. Компания, на чьих серверах размещена страница, может недолго хранить технические данные, например IP-адрес, в целях безопасности.",
  "Αν πατήσεις «Διάβασέ το μου», το κείμενο των οδηγιών το διαβάζει η φωνή της συσκευής ή του browser σου. Αν στείλεις τη λίστα σου, τη βλέπει όποιος τη λάβει και η εφαρμογή που διάλεξες.": "Если нажать «Прочитать вслух», инструкции прочитает голос вашего устройства или браузера. Если вы отправите список, его увидят получатель и выбранное вами приложение.",
  "Μεγαλώνω παιδί ως ανάδοχος γονέας": "Я воспитываю ребёнка как приёмный родитель",
  "Είμαστε ασφαλισμένοι ως αγρότες (πρώην ΟΓΑ)": "Мы застрахованы как фермеры (бывший OGA)",
  "Πλήρωσα πρόσφατα έξοδα κηδείας": "Недавно я оплатил(а) похороны"
 }
};
const t = (key, ...args) => {
  const text = DICT[LANG] && DICT[LANG][key] !== undefined ? DICT[LANG][key] : key;
  return args.reduce((out, arg, i) => out.split(`{${i}}`).join(arg), text);
};

const QUESTIONS = [
  {
    id: "age", short: t("Ηλικία"), title: t("Πόσων χρονών είσαι;"),
    options: [
      { id: "18-29", label: t("18 έως 29") },
      { id: "30-64", label: t("30 έως 64") },
      { id: "65+", label: t("65 και πάνω") },
    ],
  },
  {
    id: "work", short: t("Εργασία"), title: t("Με τι ασχολείσαι τώρα;"),
    options: [
      { id: "student", label: t("Φοιτητής / Φοιτήτρια") },
      { id: "employee", label: t("Μισθωτός / Μισθωτή") },
      { id: "freelancer", label: t("Ελεύθερος επαγγελματίας") },
      { id: "unemployed", label: t("Άνεργος / Άνεργη") },
      { id: "pensioner", label: t("Συνταξιούχος") },
      { id: "none", label: t("Δεν εργάζομαι"), hint: t("Για παράδειγμα οικιακά, χωρίς κάρτα ανεργίας") },
    ],
  },
  {
    id: "family", short: t("Οικογένεια"), title: t("Ποια είναι η οικογενειακή σου κατάσταση;"),
    options: [
      { id: "single", label: t("Άγαμος / Άγαμη"), hint: t("Επίσης διαζευγμένοι ή σε χηρεία, χωρίς παιδιά") },
      { id: "married", label: t("Έγγαμος / Έγγαμη"), hint: t("Ή με σύμφωνο συμβίωσης, χωρίς παιδιά") },
      { id: "kids", label: t("Με παιδιά"), hint: t("Και για μονογονεϊκές οικογένειες") },
    ],
  },
  {
    id: "kids", short: t("Παιδιά"), title: t("Πόσα παιδιά έχεις;"), when: (a) => a.family === "kids",
    help: t("Μέτρα όσα είναι έως 18 χρονών, ή έως 24 αν σπουδάζουν."),
    options: [
      { id: 1, label: t("1 παιδί") },
      { id: 2, label: t("2 παιδιά") },
      { id: 3, label: t("3 παιδιά") },
      { id: 4, label: t("4 ή περισσότερα παιδιά") },
    ],
  },
  {
    id: "income", short: t("Εισόδημα"), title: t("Πόσα βγάζει όλη η οικογένεια τον χρόνο;"),
    help: t("Βάλε περίπου το ποσό που γράφει το εκκαθαριστικό της εφορίας. Αν είσαι φοιτητής, μέτρα και το εισόδημα των γονιών σου."),
    options: [
      { id: "i1", label: t("Έως 7.000 €"), lo: 0, hi: 7000 },
      { id: "i2", label: t("7.001 έως 16.000 €"), lo: 7000, hi: 16000 },
      { id: "i3", label: t("16.001 έως 25.000 €"), lo: 16000, hi: 25000 },
      { id: "i4", label: t("25.001 έως 35.000 €"), lo: 25000, hi: 35000 },
      { id: "i5", label: t("Πάνω από 35.000 €"), lo: 35000, hi: 1e9 },
    ],
  },
  {
    id: "home", short: t("Κατοικία"), title: t("Πού μένεις;"),
    options: [
      { id: "rent", label: t("Σε ενοίκιο") },
      { id: "own", label: t("Σε δικό μου σπίτι") },
      { id: "guest", label: t("Με φιλοξενούν"), hint: t("Για παράδειγμα γονείς ή συγγενείς") },
    ],
  },
  {
    id: "extra", short: t("Άλλα"), title: t("Ισχύει κάτι από αυτά;"), multi: true,
    help: t("Διάλεξε όσα ταιριάζουν. Η απάντηση μένει μόνο στη συσκευή σου."),
    options: [
      { id: "baby", label: t("Περιμένουμε μωρό ή έχουμε νεογέννητο") },
      { id: "toddler", label: t("Έχω παιδί έως 4 χρονών"), when: (a) => a.family === "kids" },
      { id: "disability", label: t("Υπάρχει αναπηρία στην οικογένεια") },
      { id: "car", label: t("Έχω αυτοκίνητο ή μηχανή") },
      { id: "oldhouse", label: t("Έχω παλιό σπίτι, με άδεια έως το 1990") },
      { id: "foster", label: t("Μεγαλώνω παιδί ως ανάδοχος γονέας") },
      { id: "farmer", label: t("Είμαστε ασφαλισμένοι ως αγρότες (πρώην ΟΓΑ)") },
      { id: "funeral", label: t("Πλήρωσα πρόσφατα έξοδα κηδείας") },
      { id: "nothing", label: t("Τίποτα από αυτά") },
    ],
  },
];

const CATEGORIES = [
  { id: "housing", label: t("Στέγαση"), icon: House },
  { id: "youth", label: t("Νέοι"), icon: GraduationCap },
  { id: "family", label: t("Οικογένεια"), icon: Baby },
  { id: "work", label: t("Εργασία"), icon: Briefcase },
  { id: "energy", label: t("Ενέργεια"), icon: Zap },
  { id: "income", label: t("Εισόδημα"), icon: Wallet },
  { id: "disability", label: t("Αναπηρία"), icon: Accessibility },
  { id: "car", label: t("Αυτοκίνητο"), icon: Car },
  { id: "health", label: t("Υγεία"), icon: HeartPulse },
  { id: "paperwork", label: t("Διευκολύνσεις"), icon: FileText },
];

const STATUS = {
  pay: { label: t("Θέλει πληρωμή"), icon: CalendarDays, cls: "bg-stone-950 text-white", order: -1 },
  open: { label: t("Ανοιχτό για αιτήσεις"), icon: CircleCheck, cls: "bg-emerald-800 text-white", order: 0 },
  auto: { label: t("Δίνεται χωρίς αίτηση"), icon: Check, cls: "bg-blue-100 text-blue-950", order: 1 },
  soon: { label: t("Αναμένεται σύντομα"), icon: Clock, cls: "bg-yellow-200 text-stone-950", order: 2 },
  check: { label: t("Δες αν είναι ανοιχτό"), icon: Info, cls: "bg-yellow-200 text-stone-950", order: 3 },
  closed: { label: t("Έκλεισε προς το παρόν"), icon: Lock, cls: "bg-stone-200 text-stone-800", order: 4 },
};

/*
 * phases: [έως ημερομηνία, κατάσταση, προαιρετική προθεσμία]. Η κατάσταση αλλάζει μόνη της με τον χρόνο.
 *   Όταν περάσουν όλες, η κάρτα γράφει «Δες αν είναι ανοιχτό» αντί για κάτι παλιό.
 * src: πού ελέγχθηκαν τα στοιχεία. slug: ο φάκελος της ξεχωριστής σελίδας κάθε παροχής.
 * remind: ημερομηνία και κείμενο για την υπενθύμιση στο ημερολόγιο.
 * rules: ποιες απαντήσεις ταιριάζουν. Ό,τι λείπει, δεν ελέγχεται.
 * rules.all: όσα πρέπει να ισχύουν όλα μαζί από την τελευταία ερώτηση.
 * rules.cap: όριο εισοδήματος ανά οικογενειακή κατάσταση, ως [σίγουρα έως, ίσως έως].
 *   Με παιδιά, το όριο υπολογίζεται από τον αριθμό τους. Το «ίσως» υπάρχει γιατί δεν ρωτάμε
 *   αν η οικογένεια είναι μονογονεϊκή. Το 4 σημαίνει «4 ή περισσότερα».
 */
const byKids = (lone, couple = lone) => (n) => [lone(n), couple(n === 4 ? 7 : n)];

const BENEFIT_DATA = [
  {
    id: "spiti3", slug: "spiti-mou-3", remind: ["2027-01-07", "Δες αν άνοιξαν οι αιτήσεις"], cat: "housing", title: "Σπίτι μου 3", amount: "Δάνειο έως 230.000 €",
    amountNote: "με το μισό χωρίς τόκο", status: "soon", deadline: "Οι αιτήσεις αναμένονται αρχές Ιανουαρίου 2027",
    note: "Για ηλικίες 25 έως 55 και εισόδημα από 10.000 €",
    what: "Φθηνότερο δάνειο για να αγοράσεις το πρώτο σου σπίτι. Δεν είναι επίδομα. Τα χρήματα τα επιστρέφεις στην τράπεζα.",
    who: "Για εισόδημα έως 25.000 € αν είσαι άγαμος ή έως 35.000 € αν είσαι παντρεμένος, και 7.000 € παραπάνω για κάθε παιδί. Το σπίτι πρέπει να κοστίζει έως 300.000 € και να έχει χτιστεί έως το 2009. Τρίτεκνοι, πολύτεκνοι, μονογονείς και άτομα με αναπηρία πληρώνουν ακόμη λιγότερο τόκο.",
    docs: ["Ταυτότητα", "Κωδικοί Taxisnet", "Εκκαθαριστικό της εφορίας", "Έντυπο Ε9 με τα ακίνητά σου", "Ό,τι άλλο ζητήσει η τράπεζα"],
    steps: ["Περίμενε να ανακοινωθεί η ημερομηνία στις σελίδες των τραπεζών.", "Κάνε αίτηση σε μία μόνο τράπεζα που συμμετέχει.", "Περίμενε την πρώτη έγκριση από την τράπεζα.", "Βρες σπίτι που ταιριάζει στους όρους και δώσε τα χαρτιά του στην τράπεζα."],
    tip: "Το δάνειο καλύπτει έως το 90% της αξίας. Το υπόλοιπο 10% και τα έξοδα της αγοράς τα βάζεις εσύ. Μη δώσεις προκαταβολή πριν μιλήσεις με την τράπεζα.",
    phases: [["2027-01-15","soon"],["2027-10-31","check","Έως 31 Οκτωβρίου 2027, όσο υπάρχουν χρήματα"]],
    infoOnly: true,
    url: "https://stegasi.gov.gr",
    src: ["Το Βήμα, όροι του προγράμματος, 22/12/2026", "https://www.tovima.gr/2026/12/22/finance/spiti-mou-iii-arxizei-i-diadikasia-ypovolis-aitiseon-oi-dikaiouxoi-kai-ta-kritiria/"],
    rules: { age: ["18-29", "30-64"], home: ["rent", "guest"], income: ["i2", "i3", "i4", "i5"], cap: { single: [25000, 25000], married: [35000, 35000], kids: byKids((n) => 25000 + 7000 * n, (n) => 35000 + 7000 * n) } },
  },
  {
    id: "kideia", slug: "exoda-kideias", cat: "income", title: "Έξοδα Κηδείας από τον ΕΦΚΑ", amount: "883,92 € για το πρώην ΙΚΑ",
    amountNote: "σε άλλα ταμεία το ποσό διαφέρει", status: "open", deadline: "Κάνε την αίτηση σύντομα, μερικά ταμεία έχουν προθεσμία",
    what: "Ο ΕΦΚΑ επιστρέφει ένα μέρος από τα έξοδα της κηδείας. Τα χρήματα τα παίρνει όποιος την πλήρωσε.",
    who: "Για όποιον πλήρωσε την κηδεία ενός συνταξιούχου ή ασφαλισμένου του ΕΦΚΑ. Για το πρώην ΟΓΑ το ποσό είναι 800 € και για τους συνταξιούχους του πρώην ΟΑΕΕ 762 €.",
    docs: ["Κωδικοί Taxisnet", "Ληξιαρχική πράξη θανάτου", "Τιμολόγιο του γραφείου τελετών στο όνομά σου", "IBAN"],
    steps: ["Δες ότι ο θάνατος έχει δηλωθεί στο ληξιαρχείο.", "Ζήτησε το τιμολόγιο στο όνομα εκείνου που πλήρωσε.", "Πάτησε το μπλε κουμπί και συνδέσου με Taxisnet.", "Έλεγξε τα στοιχεία, γράψε το IBAN σου και κάνε υποβολή."],
    tip: "Από τις 6 Οκτωβρίου 2026 το τιμολόγιο πρέπει να έχει αριθμό ΜΑΡΚ της ΑΑΔΕ. Ζήτησέ το από το γραφείο τελετών. Για βοήθεια πάρε το 1555.",
    url: "https://www.gov.gr/el/services/1001476/plerome-exodon-kedeias",
    src: ["myEpidoma, με στοιχεία του e-ΕΦΚΑ", "https://myepidoma.gr/el/benefits/voithima-exodon-kideias"],
    rules: { extra: ["funeral"] },
  },
  {
    id: "epochiko", slug: "epochiko-voithima-dypa", remind: ["2027-09-10", "Δες αν άνοιξαν οι αιτήσεις"], cat: "work", title: "Εποχικό Βοήθημα ΔΥΠΑ", amount: "719–1.438 €",
    amountNote: "μία φορά τον χρόνο", status: "closed", deadline: "Έληξε στις 30 Νοεμβρίου 2026. Ανοίγει συνήθως τον Σεπτέμβριο",
    note: "Μόνο για ορισμένα εποχικά επαγγέλματα",
    what: "Χρήματα μία φορά τον χρόνο για όσους κάνουν δουλειές που σταματούν κάποιους μήνες.",
    who: "Για οικοδόμους, εργαζόμενους σε τουρισμό και εστίαση, μουσικούς, ηθοποιούς, δασεργάτες, χειριστές μηχανημάτων και μερικά ακόμη επαγγέλματα. Μετρούν τα ένσημα της προηγούμενης χρονιάς. Για τουρισμό και εστίαση χρειάστηκαν τουλάχιστον 75.",
    docs: ["Κωδικοί Taxisnet", "Ένσημα της προηγούμενης χρονιάς", "Βεβαίωση σωματείου, για μουσικούς και χορευτές", "IBAN"],
    steps: ["Δες στον ΕΦΚΑ πόσα ένσημα έχεις και με ποιο επάγγελμα.", "Τον Σεπτέμβριο μπες στη σελίδα της ΔΥΠΑ ή στο gov.gr.", "Συνδέσου με Taxisnet και διάλεξε το επάγγελμά σου.", "Αν δυσκολεύεσαι, πήγαινε σε ΚΕΠ."],
    tip: "Αν δικαιούσαι κανονικό επίδομα ανεργίας το ίδιο διάστημα, συνήθως δεν παίρνεις και αυτό. Εξαίρεση είναι οι οικοδόμοι.",
    phases: [["2027-08-31","closed"]],
    infoOnly: true,
    url: "https://www.dypa.gov.gr",
    src: ["Newmoney, όροι για το 2026", "https://www.newmoney.gr/roh/palmos-oikonomias/oikonomia/dipa-pente-imeres-gia-epidoma-eos-1-438-evro-pii-to-dikeounte-ke-pos-ginete-i-etisi/"],
    rules: { work: ["employee", "unemployed"] },
  },
  {
    id: "apolyto", slug: "epidoma-apolytis-anapirias", cat: "disability", title: "Επίδομα Απόλυτης Αναπηρίας", amount: "201,71 € έως 671,40 € τον μήνα",
    status: "open", deadline: "Έως 4 μήνες μετά την απόφαση ΚΕΠΑ",
    note: "Μόνο αν χρειάζεται φροντίδα από άλλον άνθρωπο",
    what: "Επιπλέον χρήματα στη σύνταξη, για συνταξιούχο που χρειάζεται άλλον άνθρωπο δίπλα του κάθε μέρα.",
    who: "Κυρίως για όσους παίρνουν σύνταξη αναπηρίας. Για σύνταξη γήρατος δίνεται γενικά μόνο σε τυφλούς. Για σύνταξη χηρείας, μόνο αν ο άνθρωπος που πέθανε είχε ασφαλιστεί πριν από το 1993.",
    docs: ["Κωδικοί Taxisnet", "Απόφαση ΚΕΠΑ που γράφει ότι χρειάζεται βοήθεια άλλου προσώπου", "Στοιχεία της σύνταξης", "IBAN"],
    steps: ["Κάνε αίτηση για ΚΕΠΑ στην Εθνική Πύλη Αναπηρίας.", "Περίμενε την απόφαση και δες αν γράφει «συμπαράσταση ετέρου προσώπου».", "Κάνε αίτηση στον ΕΦΚΑ με Taxisnet, μέσα σε 4 μήνες.", "Για βοήθεια πάρε το 1555."],
    tip: "Όσοι ασφαλίστηκαν πριν από το 1993 παίρνουν 50% πάνω στη σύνταξη, έως 671,40 €. Οι νεότεροι παίρνουν 201,71 €. Αν η αίτηση γίνει στους 4 μήνες, τα χρήματα δίνονται αναδρομικά.",
    infoOnly: true,
    url: "https://www.efka.gov.gr",
    src: ["Τα Νέα, ποσά του 2026", "https://www.tanea.gr/2026/05/01/economy/epidoma-apolytis-anapirias-poioi-to-dikaiountai-kai-pos-xorigeitai-apo-ton-efka/"],
    rules: { work: ["pensioner"], extra: ["disability"] },
  },
  {
    id: "aftoapascholoumenoi", slug: "voithima-anergias-aftoapascholoumenon", cat: "work", title: "Βοήθημα Ανεργίας για Ελεύθερους Επαγγελματίες", amount: "565 € τον μήνα",
    amountNote: "για 3 έως 9 μήνες", status: "open", deadline: "Αφού κλείσεις τη δουλειά σου. Ρώτα τη ΔΥΠΑ για την προθεσμία",
    note: "Μόνο αν έκλεισες την επιχείρησή σου",
    what: "Χρήματα κάθε μήνα για όποιον είχε δική του δουλειά και την έκλεισε.",
    who: "Χρειάζεσαι τουλάχιστον 3 χρόνια ασφάλισης και πληρωμένες εισφορές ανεργίας. Τα τελευταία δύο χρόνια μαζί, το εισόδημά σου πρέπει να είναι έως 30.000 € και της οικογένειας έως 40.000 €. Δεν δίνεται αν έπιασες άλλη δουλειά.",
    docs: ["Κωδικοί Taxisnet", "Βεβαίωση διακοπής από την εφορία", "Στοιχεία ασφάλισης από τον ΕΦΚΑ", "Εκκαθαριστικά των δύο τελευταίων χρόνων", "IBAN"],
    steps: ["Κάνε διακοπή επαγγέλματος στην εφορία και στον ΕΦΚΑ.", "Βγάλε κάρτα ανεργίας.", "Ρώτα τη ΔΥΠΑ, στο 1555, τι προθεσμία και τι χαρτιά χρειάζονται.", "Κάνε την αίτηση στη ΔΥΠΑ."],
    tip: "Όσο περισσότερα χρόνια ασφάλισης έχεις, τόσο περισσότερους μήνες πληρώνεσαι. Οι 9 μήνες δίνονται με 15 χρόνια και πάνω.",
    infoOnly: true,
    url: "https://mitos.gov.gr/index.php/ΔΔ:Βοήθημα_ανεργίας_αυτοτελώς_και_ανεξαρτήτως_απασχολούμενων",
    src: ["Workenter, όροι για το 2026", "https://workenter.gr/dypa-poioi-menoun-ektos-apo-to-voithima-ton-565-evro-1002578"],
    rules: { age: ["18-29", "30-64"], work: ["unemployed", "freelancer"] },
  },
  {
    id: "anadochi", slug: "epidoma-anadochis", cat: "family", title: "Επίδομα Αναδοχής", amount: "525 ή 750 € τον μήνα",
    amountNote: "για κάθε παιδί", status: "open", deadline: "Όλο τον χρόνο",
    what: "Χρήματα κάθε μήνα για οικογένειες που μεγαλώνουν στο σπίτι τους ένα παιδί ως ανάδοχοι γονείς.",
    who: "Για ανάδοχους γονείς όταν η αναδοχή είναι γραμμένη στο Εθνικό Μητρώο. Δίνονται 525 € για κάθε παιδί, ή 750 € αν το παιδί έχει πάθηση με αναπηρία.",
    docs: ["Κωδικοί Taxisnet", "Απόφαση ή σύμβαση αναδοχής", "ΑΜΚΑ δικό σου και του παιδιού", "Γνωμάτευση, αν το παιδί έχει αναπηρία", "IBAN"],
    steps: ["Ρώτα την κοινωνική λειτουργό αν η αναδοχή μπήκε στο Εθνικό Μητρώο.", "Πάτησε το μπλε κουμπί και συνδέσου με Taxisnet.", "Συμπλήρωσε την αίτηση οικονομικής ενίσχυσης αναδοχής.", "Κάνε μία αίτηση για κάθε παιδί."],
    tip: "Τα χρήματα δίνονται όσο κρατά η αναδοχή. Σε παιδιά με αναπηρία ή που σπουδάζουν μπορεί να συνεχιστούν και μετά τα 18.",
    url: "https://www.anynet.gr",
    src: ["ΟΠΕΚΑ, Επίδομα Αναδοχής", "https://opeka.gov.gr/oikogeneia/epidoma-anadochis/"],
    rules: { extra: ["foster"] },
  },
  {
    id: "agrotiki", slug: "vraveia-agrotikis-estias", remind: ["2027-06-15", "Δες αν άνοιξαν οι αιτήσεις"], cat: "youth", title: "Βραβεία και Βοηθήματα Αγροτικής Εστίας", amount: "700 ή 1.000 €",
    amountNote: "μία φορά", status: "closed", deadline: "Έληξαν για το 2026. Το 2026 άνοιξαν στις 15 Ιουνίου",
    note: "Μόνο για οικογένειες ασφαλισμένες ως αγρότες",
    what: "Χρήματα από τον ΟΠΕΚΑ για αγροτικές οικογένειες, για παιδιά που πέρασαν σε πανεπιστήμιο και για μεγάλες οικογένειες.",
    who: "Για ασφαλισμένους ή συνταξιούχους του πρώην ΟΓΑ. Το 2026 έδωσε 1.000 € σε παιδιά που πέρασαν με Πανελλαδικές σε δημόσιο πανεπιστήμιο, 700 € σε τρίτεκνους και 1.000 € σε πολύτεκνους. Υπάρχουν και εισοδηματικά όρια.",
    docs: ["Κωδικοί Taxisnet", "ΑΜΚΑ γονέα και παιδιού", "Βεβαίωση εγγραφής στη σχολή, για το βραβείο", "Εκκαθαριστικό", "IBAN"],
    steps: ["Από τον Ιούνιο κοίτα τη σελίδα της Αγροτικής Εστίας στον ΟΠΕΚΑ.", "Διάλεξε το πρόγραμμα που σου ταιριάζει.", "Κάνε την αίτηση ηλεκτρονικά. Συνήθως την κάνει ο γονέας.", "Αν οι αιτήσεις είναι πολλές, γίνεται κλήρωση. Δες τα αποτελέσματα στην ίδια σελίδα."],
    tip: "Η Αγροτική Εστία έχει και άλλα προγράμματα, όπως διακοπές και εκδρομές. Στην ίδια σελίδα είναι όλα μαζί.",
    phases: [["2027-06-14","closed"]],
    infoOnly: true,
    url: "https://opeka.gov.gr/agrotiki-estia/",
    src: ["ΟΠΕΚΑ, Αγροτική Εστία", "https://opeka.gov.gr/agrotiki-estia/"],
    rules: { extra: ["farmer"] },
  },
  {
    id: "teli", slug: "teli-kykloforias", remind: ["2026-12-31", "Τελευταία ημέρα χωρίς πρόστιμο"], cat: "car", title: "Τέλη Κυκλοφορίας 2027", amount: "Το ποσό εξαρτάται από το όχημα",
    status: "pay", deadline: "Έως 31 Δεκεμβρίου 2026, χωρίς πρόστιμο",
    what: "Δεν είναι επίδομα. Είναι ο φόρος που πληρώνεις κάθε χρόνο για το αυτοκίνητο ή τη μηχανή σου. Τον βάλαμε εδώ για να μην πληρώσεις πρόστιμο.",
    who: "Για όποιον έχει αυτοκίνητο ή μηχανή που κυκλοφορεί. Αν αργήσεις, πληρώνεις 25% παραπάνω τον Ιανουάριο, 50% τον Φεβρουάριο και τα διπλά από την 1η Μαρτίου. Το μικρότερο πρόστιμο είναι 30 €.",
    docs: ["Αριθμός κυκλοφορίας", "Κωδικοί Taxisnet, ή το ΑΦΜ που γράφει η άδεια κυκλοφορίας", "Κάρτα ή κωδικοί της τράπεζάς σου"],
    steps: ["Μπες στο myAADE και άνοιξε το myCAR.", "Διάλεξε «Τέλη Κυκλοφορίας» και κατέβασε το ειδοποιητήριο για το 2027.", "Πλήρωσε με τον κωδικό πληρωμής ή το QR, από την τράπεζα, το κινητό ή τα ΕΛΤΑ.", "Κράτα την απόδειξη. Δεν χρειάζεται σήμα στο τζάμι."],
    tip: "Πρόσεχε τις απάτες. Μην πληρώνεις από σύνδεσμο που ήρθε με SMS ή email. Μπες μόνος σου στο myAADE.",
    phases: [["2026-12-31","pay","Έως 31 Δεκεμβρίου 2026, χωρίς πρόστιμο"],["2027-01-31","pay","Έως 31 Ιανουαρίου 2027, με πρόστιμο 25%"],["2027-02-28","pay","Έως 28 Φεβρουαρίου 2027, με πρόστιμο 50%"],["2027-10-31","pay","Εκπρόθεσμα, με πρόστιμο 100%"]],
    infoOnly: true,
    url: "https://myaade.gov.gr",
    src: ["SocialTax, τέλη κυκλοφορίας 2027", "https://www.socialtax.gr/teli-kykloforias-2027/"],
    rules: { extra: ["car"] },
  },
  {
    id: "akinisia", slug: "akinisia-ochimatos", remind: ["2026-12-31", "Τελευταία ημέρα για δήλωση ακινησίας"], cat: "car", title: "Ακινησία Οχήματος", amount: "Δεν πληρώνεις τέλη κυκλοφορίας",
    status: "open", deadline: "Έως 31 Δεκεμβρίου 2026 για το 2027",
    note: "Μόνο αν δεν θα οδηγείς το όχημα",
    what: "Δηλώνεις από το κινητό ότι το αυτοκίνητο ή η μηχανή σου δεν θα κυκλοφορεί. Έτσι δεν πληρώνεις τέλη. Τις πινακίδες τις κρατάς εσύ.",
    who: "Για αυτοκίνητα και μηχανές που μένουν σε κλειστό ή περιφραγμένο χώρο. Αν το όχημα έχει και άλλον ιδιοκτήτη, πρέπει να συμφωνήσει και εκείνος μέσα στην εφαρμογή.",
    docs: ["Κωδικοί Taxisnet", "Αριθμός κυκλοφορίας", "Άδεια κυκλοφορίας και πινακίδες στα χέρια σου", "Διεύθυνση του χώρου όπου θα μείνει το όχημα"],
    steps: ["Μπες στο myAADE και άνοιξε το myCAR.", "Διάλεξε «Ψηφιακή Ακινησία» και γράψε τον αριθμό κυκλοφορίας.", "Γράψε τη διεύθυνση του χώρου και πάτησε υποβολή.", "Αν υπάρχει συνιδιοκτήτης, πες του να το εγκρίνει στο δικό του myAADE."],
    tip: "Αν το οδηγήσεις ενώ είναι σε ακινησία, το πρόστιμο είναι 10.000 €. Μία φορά τον χρόνο, από την 1η Απριλίου, μπορείς να το κυκλοφορήσεις πληρώνοντας μόνο τους μήνες που θες.",
    phases: [["2026-12-31","open"],["2027-10-31","closed","Έληξε στις 31 Δεκεμβρίου 2026 για το 2027"]],
    url: "https://myaade.gov.gr",
    src: ["ΑΑΔΕ, συχνές ερωτήσεις για το myCAR", "https://www.aade.gr/sites/default/files/2026-02/FAQs_el_myCAR_1.pdf"],
    rules: { extra: ["car"] },
  },
  {
    id: "teli-amea", slug: "apallagi-teli-kykloforias-anapiria", cat: "disability", title: "Απαλλαγή από Τέλη Κυκλοφορίας λόγω Αναπηρίας", amount: "Μηδέν τέλη για ένα αυτοκίνητο",
    status: "open", deadline: "Όλο τον χρόνο",
    note: "Δεν ισχύει για όλες τις αναπηρίες",
    what: "Άτομα με ορισμένες αναπηρίες δεν πληρώνουν τέλη κυκλοφορίας για το αυτοκίνητό τους. Η αίτηση γίνεται πια από το myCAR.",
    who: "Για όσους η απόφαση ΚΕΠΑ γράφει ότι δικαιούνται την απαλλαγή. Συνήθως το αυτοκίνητο πρέπει να είναι έως 1.650 κυβικά και να ανήκει ολόκληρο στο άτομο με αναπηρία, ή στον γονέα αν πρόκειται για ανήλικο.",
    docs: ["Κωδικοί Taxisnet", "Απόφαση ΚΕΠΑ σε ισχύ", "Άδεια κυκλοφορίας", "ΑΜΚΑ του παιδιού, αν η αίτηση είναι για ανήλικο"],
    steps: ["Διάβασε την απόφαση ΚΕΠΑ και δες αν αναφέρει την απαλλαγή.", "Μπες στο myAADE και άνοιξε το myCAR.", "Κάνε το αίτημα απαλλαγής και διάλεξε το αυτοκίνητο.", "Αν η απόφαση είναι πριν από τις 16 Σεπτεμβρίου 2022, στείλε την αίτηση από «Τα Αιτήματά μου» στο myAADE."],
    tip: "Η απαλλαγή ισχύει από τη χρονιά που αρχίζει η απόφαση ΚΕΠΑ. Για βοήθεια πάρε το 1521, χωρίς χρέωση.",
    url: "https://myaade.gov.gr",
    src: ["ΑΑΔΕ, δελτίο τύπου 4/2/2026", "https://aade.gr/sites/default/files/2026-02/d.t._04.02.2026..pdf"],
    rules: { extra: ["disability"], all: ["car", "disability"] },
  },
  {
    id: "enfia", slug: "meiosi-enfia", cat: "housing", title: "Μείωση ΕΝΦΙΑ", amount: "Από 10% έως 100% λιγότερος φόρος",
    status: "auto", deadline: "Κάθε χρόνο, με το εκκαθαριστικό του ΕΝΦΙΑ",
    note: "Μόνο αν ισχύει ένα από όσα γράφει ο οδηγός",
    what: "Πληρώνεις λιγότερο φόρο για το σπίτι σου, ή και καθόλου. Οι περισσότερες μειώσεις μπαίνουν μόνες τους, αν τα στοιχεία σου στην εφορία είναι σωστά.",
    who: "Μισός φόρος: εισόδημα έως 9.000 €, και 1.000 € παραπάνω για σύζυγο και κάθε παιδί, σπίτια έως 150 τ.μ. και περιουσία έως 85.000 € (άγαμοι) ή έως 200.000 € (με δύο παιδιά). Μηδέν φόρος: με τρία παιδιά ή αναπηρία 80%, και εισόδημα έως 12.000 €, με την ίδια αύξηση. Το 2027 μηδέν φόρος και για την κύρια κατοικία σε μικρά χωριά έξω από την Αττική.",
    docs: ["Κωδικοί Taxisnet", "Έντυπο Ε9 με σωστά στοιχεία", "Φορολογική δήλωση", "Ασφαλιστήριο του σπιτιού, αν έχεις"],
    steps: ["Μπες στο myAADE και έλεγξε ότι το Ε9 σου είναι σωστό.", "Κάνε τη φορολογική σου δήλωση στην ώρα της.", "Αν έχεις ασφάλεια σπιτιού, δες ότι γράφει σεισμό, φωτιά και πλημμύρα.", "Όταν βγει το εκκαθαριστικό, συνήθως τον Μάρτιο, δες αν μπήκε η μείωση."],
    tip: "Σπίτι ασφαλισμένο για σεισμό, φωτιά και πλημμύρα έχει 20% μείωση, ή 10% αν αξίζει πάνω από 500.000 €. Αυτή δεν εξαρτάται από το εισόδημα.",
    infoOnly: true,
    url: "https://myaade.gov.gr",
    src: ["TaxRevenue, εκπτώσεις ΕΝΦΙΑ 2027", "https://taxrevenue.gr/enfia-2027-ekptoseis-apallages/"],
    rules: { home: ["own"] },
  },
  {
    id: "ntantades", slug: "ntantades-tis-geitonias", cat: "family", title: "Νταντάδες της Γειτονιάς", amount: "300–500 € τον μήνα",
    amountNote: "για κάθε παιδί", status: "open", deadline: "Όσο υπάρχουν χρήματα, έως 31 Δεκεμβρίου 2028",
    note: "Μόνο για παιδί από 2 μηνών έως 2,5 ετών",
    what: "Χρήματα για να πληρώνεις μια νταντά που προσέχει το μωρό σου στο σπίτι, όσο δουλεύεις ή σπουδάζεις.",
    who: "Για μητέρες, και για πατέρες που έχουν μόνοι τους την επιμέλεια. Το δικό σου εισόδημα, όχι όλης της οικογένειας, πρέπει να είναι έως 24.000 € με ένα παιδί ή 27.000 € με δύο. Με τρία ή περισσότερα δεν υπάρχει όριο. Δεν δίνεται όσο είσαι σε άδεια μητρότητας για το ίδιο παιδί.",
    docs: ["Κωδικοί Taxisnet", "Τελευταίο εκκαθαριστικό της εφορίας", "ΑΜΚΑ δικό σου και του παιδιού", "Στοιχεία εργασίας, σπουδών ή κάρτα ανεργίας", "IBAN στο όνομά σου"],
    steps: ["Πάτησε το μπλε κουμπί και συνδέσου με Taxisnet.", "Κάνε μία αίτηση για κάθε παιδί.", "Όταν εγκριθεί, διάλεξε νταντά από τη λίστα της περιοχής σου και κάντε τη συμφωνία μέσα στην πλατφόρμα.", "Κάθε μήνα πλήρωσέ τη με εργόσημο και ζήτησε τα χρήματα πίσω."],
    tip: "Με πλήρη εργασία παίρνεις 500 €. Με μερική εργασία ή σπουδές παίρνεις 300 €. Οι άνεργοι παίρνουν 300 € για έως 3 μήνες.",
    url: "https://ntantades.gov.gr",
    src: ["TaxRevenue, με βάση την πρόσκληση Ιουνίου 2026", "https://taxrevenue.gr/ntantades-geitonias-2026-ti-einai-dikaiouchoi/"],
    rules: { extra: ["baby", "toddler"], work: ["employee", "freelancer", "unemployed", "student"], cap: { single: [24000, Infinity], married: [24000, Infinity], kids: byKids((n) => (n > 2 ? Infinity : 21000 + 3000 * n), () => Infinity) } },
  },
  {
    id: "prolamvano", slug: "dorean-proliptikes-exetaseis", cat: "health", title: "Δωρεάν Προληπτικές Εξετάσεις", amount: "Δωρεάν, και για ανασφάλιστους",
    status: "open", deadline: "Οι εξετάσεις ανοίγουν σταδιακά",
    what: "Εξετάσεις για να βρεθεί νωρίς κάποιο πρόβλημα υγείας, χωρίς να πληρώσεις. Είναι το πρόγραμμα «Προλαμβάνω» του υπουργείου Υγείας.",
    who: "Με ΑΜΚΑ και ανάλογα με την ηλικία. Μαστογραφία: γυναίκες 45 έως 74. Τεστ Παπ ή HPV: γυναίκες 21 έως 65. Τεστ για το παχύ έντερο: άνδρες και γυναίκες 50 έως 69. Έλεγχος για την καρδιά: 30 έως 70.",
    docs: ["ΑΜΚΑ", "Κινητό με άυλη συνταγογράφηση, για να έρθει το μήνυμα"],
    steps: ["Ενεργοποίησε την άυλη συνταγογράφηση, αν δεν την έχεις.", "Περίμενε το SMS με το παραπεμπτικό ή μπες στην επίσημη σελίδα με τον ΑΜΚΑ σου.", "Κλείσε ραντεβού σε κέντρο που συμμετέχει.", "Πήγαινε με τον ΑΜΚΑ σου. Δεν πληρώνεις τίποτα."],
    tip: "Οι μαστογραφίες ξεκίνησαν ξανά στις 13 Οκτωβρίου 2026. Αν έχεις ήδη κάποιο σύμπτωμα, μην περιμένεις το μήνυμα. Μίλα με γιατρό.",
    infoOnly: true,
    url: "https://proliptikes.gov.gr",
    src: ["Ενημερωτική σελίδα enimeroi.gr, 1/10/2026", "https://www.enimeroi.gr/l/nea-sms-gia-dorean-mastografia-test-pap-kolonoskopisi-kai-kardiologiko-elegcho/"],
    rules: {},
  },
  {
    id: "anakainisi", slug: "anakainisi-katoikias", remind: ["2027-01-11", "Τελευταία ημέρα για κλειστά σπίτια"], cat: "housing", title: "Επιδότηση για Ανακαίνιση Σπιτιού", amount: "Έως 36.000 €",
    amountNote: "70% έως 95% των εξόδων", status: "open", deadline: "Έως 11 Ιανουαρίου 2027 για κλειστά σπίτια",
    note: "Τώρα μόνο αν έχεις ήδη Βεβαίωση Επιλεξιμότητας",
    what: "Το κράτος πληρώνει μεγάλο μέρος για να φτιάξεις ένα παλιό σπίτι. Τώρα δέχεται αιτήσεις για κλειστά σπίτια. Για σπίτια που κατοικούνται θα βγει νέα πρόσκληση.",
    who: "Για ιδιοκτήτες σπιτιού με άδεια έως το 1990 και έως 120 τ.μ., με εισόδημα έως 25.000 € (ένα άτομο) ή 35.000 € (οικογένεια). Για κάθε παιδί μετά το πρώτο το όριο ανεβαίνει κατά 5.000 €. Μετρά και η περιουσία που έχεις.",
    docs: ["Κωδικοί Taxisnet", "Βεβαίωση Επιλεξιμότητας", "Οικοδομική άδεια του σπιτιού", "Σχέδιο με τις εργασίες και το κόστος", "IBAN"],
    steps: ["Βρες τη Βεβαίωση Επιλεξιμότητας. Για κλειστά σπίτια δινόταν έως τις 30 Σεπτεμβρίου 2026.", "Ζήτησε από μηχανικό να γράψει τις εργασίες και το κόστος.", "Κάνε την αίτηση στην επίσημη σελίδα με Taxisnet.", "Περίμενε την έγκριση πριν αρχίσεις τις εργασίες."],
    tip: "Δεν έχεις βεβαίωση; Δεν προλαβαίνεις αυτόν τον γύρο. Δες ξανά τη σελίδα για τη νέα πρόσκληση.",
    phases: [["2027-01-11","open"]],
    url: "https://anakainisi.tee.gov.gr",
    src: ["Veltiono, συχνές ερωτήσεις του προγράμματος", "https://veltiono.gr/anakainisi-katoikias/syxnes-erotiseis"],
    rules: { extra: ["oldhouse"], cap: { single: [25000, 25000], married: [35000, 35000], kids: byKids((n) => 34000 + 5000 * n) } },
  },
  {
    id: "sitisi", slug: "dorean-sitisi-foititon", cat: "youth", title: "Δωρεάν Φαγητό για Φοιτητές", amount: "Δωρεάν γεύματα στη λέσχη",
    status: "check", deadline: "Κάθε πανεπιστήμιο έχει δική του ημερομηνία",
    what: "Τρως δωρεάν στη φοιτητική λέσχη, με μια κάρτα που βγάζει το πανεπιστήμιό σου.",
    who: "Από την 1η Ιανουαρίου 2027 το οικογενειακό εισόδημα πρέπει να είναι έως 45.000 € αν είσαι το μόνο παιδί, και 5.000 € παραπάνω για κάθε άλλο παιδί. Αν είσαι άγαμος πάνω από 25 ετών, μετρά μόνο το δικό σου, έως 25.000 €. Αν σπουδάζεις στον δήμο όπου μένεις μόνιμα, τα όρια είναι 10% χαμηλότερα.",
    docs: ["Φοιτητική ταυτότητα", "Εκκαθαριστικό της οικογένειας", "Πιστοποιητικό οικογενειακής κατάστασης", "Κάρτα ανεργίας, αν υπάρχει άνεργος στην οικογένεια"],
    steps: ["Άνοιξε τη σελίδα του πανεπιστημίου σου και ψάξε «σίτιση» ή «φοιτητική μέριμνα».", "Δες την ημερομηνία και τα χαρτιά που ζητά.", "Κάνε την αίτηση ηλεκτρονικά.", "Πάρε την κάρτα και δείξε τη στη λέσχη."],
    tip: "Αν εσύ ή ένας γονιός σου παίρνει επίδομα ανεργίας, το εισόδημα μπορεί να μη μετράει. Ρώτα τη γραμματεία.",
    infoOnly: true,
    url: "https://www.minedu.gov.gr",
    src: ["Alfavita, νέοι όροι από το 2027", "https://www.alfavita.gr/ekpaideysi/566247_dorean-sitisi-foititon-oi-neoi-oroi-apo-2027-eisodimatika-oria-dikaioyhoi-kai"],
    rules: { work: ["student"], cap: { single: [40500, 60000], married: [40500, 45000], kids: byKids((n) => 40500 + 4500 * n, (n) => 45000 + 5000 * n) } },
  },
  {
    id: "oreina", slug: "epidoma-oreinon-periochon", remind: ["2027-09-01", "Δες αν άνοιξαν οι αιτήσεις"], cat: "income", title: "Επίδομα Ορεινών Περιοχών", amount: "300 ή 600 €",
    amountNote: "μία φορά τον χρόνο", status: "closed", deadline: "Έληξε στις 30 Οκτωβρίου 2026. Ανοίγει συνήθως τον Σεπτέμβριο",
    note: "Μόνο αν μένεις σε ορεινή ή μειονεκτική περιοχή",
    what: "Χρήματα μία φορά τον χρόνο για οικογένειες με πολύ χαμηλό εισόδημα που ζουν μόνιμα σε ορεινά ή απομακρυσμένα μέρη.",
    who: "Για οικογενειακό εισόδημα έως 3.000 € παίρνεις 600 €, και έως 4.700 € παίρνεις 300 €. Πρέπει να μένεις εκεί τουλάχιστον δύο χρόνια.",
    docs: ["Κωδικοί Taxisnet", "Τελευταία φορολογική δήλωση", "Βεβαίωση μόνιμης κατοικίας από τον δήμο", "IBAN"],
    steps: ["Ρώτα τον δήμο σου αν η περιοχή σου είναι στη λίστα.", "Τον Σεπτέμβριο μπες στην επίσημη σελίδα με Taxisnet, ή πήγαινε στο ΚΕΠ.", "Συμπλήρωσε τα στοιχεία της οικογένειας.", "Κάνε υποβολή μέσα στην προθεσμία."],
    phases: [["2027-08-31","closed"]],
    url: "https://oreina.epidomata.gov.gr",
    src: ["TaxRevenue, με στοιχεία του ΟΠΕΚΑ", "https://taxrevenue.gr/epidoma-oreinon-meionektikon-periochon/"],
    rules: { family: ["married", "kids"], cap: { married: [0, 4700], kids: [0, 4700] } },
  },
  {
    id: "metakinisi", slug: "deltio-metakinisis-amea", remind: ["2027-07-01", "Ρώτα το ΚΕΠ αν άνοιξαν οι αιτήσεις"], cat: "disability", title: "Δελτίο Μετακίνησης για Άτομα με Αναπηρία", amount: "Δωρεάν αστικά και μισό εισιτήριο ΚΤΕΛ",
    status: "closed", deadline: "Έληξε στις 30 Νοεμβρίου 2026. Άνοιξε τον Ιούλιο το 2026",
    what: "Μια κάρτα για να ταξιδεύεις φθηνότερα. Έχεις 50% έκπτωση στα υπεραστικά ΚΤΕΛ και, με χαμηλό εισόδημα, δωρεάν λεωφορεία της πόλης σου.",
    who: "Για αναπηρία 67% και πάνω, ή για όσους παίρνουν αναπηρικό επίδομα από τον ΟΠΕΚΑ. Για τα δωρεάν λεωφορεία, το ατομικό εισόδημα πρέπει να είναι έως 23.000 €.",
    docs: ["Απόφαση ΚΕΠΑ ή Κάρτα Αναπηρίας", "Ταυτότητα", "Εκκαθαριστικό, για τα δωρεάν λεωφορεία", "Μία φωτογραφία, αν τη ζητήσουν"],
    steps: ["Ρώτα το ΚΕΠ της περιοχής σου πότε ανοίγουν οι αιτήσεις για το 2027.", "Μάζεψε τα χαρτιά.", "Πήγαινε στο ΚΕΠ, ή στείλε κάποιον με εξουσιοδότηση.", "Δείξε το δελτίο κάθε φορά που βγάζεις εισιτήριο."],
    tip: "Τα δελτία του 2026 ισχύουν έως τις 31 Δεκεμβρίου 2026. Ρώτα το ΚΕΠ αν θα δοθεί παράταση.",
    phases: [["2027-06-30","closed"]],
    infoOnly: true,
    url: "https://mitos.gov.gr/index.php/ΔΔ:Δελτίο_Μετακίνησης_Ατόμων_με_Αναπηρία_2025",
    src: ["Workenter, όροι για το 2026", "https://workenter.gr/deltio-metakinisis-amea-2026-pote-xekinoun-oi-aitiseis-kai-poioi-to-dikaiountai-947375"],
    rules: { extra: ["disability"] },
  },
  {
    id: "stegasi", slug: "epidoma-enoikiou", cat: "housing", title: "Επίδομα Ενοικίου", amount: "70–210 € τον μήνα",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Χρήματα κάθε μήνα για να πληρώνεις πιο εύκολα το ενοίκιο του σπιτιού σου. Όσο περισσότερα άτομα μένετε μαζί, τόσο μεγαλύτερο είναι το ποσό.",
    who: "Για όσους νοικιάζουν το σπίτι όπου μένουν και έχουν εισόδημα έως 7.000 € (ένα άτομο), και 3.500 € παραπάνω για κάθε ακόμη μέλος. Πρέπει να ζεις μόνιμα στην Ελλάδα τα τελευταία 5 χρόνια, ή 12 αν είσαι από χώρα εκτός Ευρωπαϊκής Ένωσης.",
    docs: ["Κωδικοί Taxisnet", "Ηλεκτρονικό μισθωτήριο που ισχύει", "Τελευταία φορολογική δήλωση", "Αριθμός λογαριασμού (IBAN) στο όνομά σου", "Βεβαίωση φοίτησης, αν έχεις παιδιά στο σχολείο"],
    steps: ["Πάτησε το μπλε κουμπί για να ανοίξει η σελίδα στο gov.gr.", "Συνδέσου με τους κωδικούς Taxisnet.", "Έλεγξε ότι τα άτομα του σπιτιού και το μισθωτήριο είναι σωστά.", "Γράψε το IBAN σου και πάτησε υποβολή. Η έγκριση ισχύει 6 μήνες και μετά κάνεις νέα αίτηση."],
    tip: "Αν δυσκολεύεσαι με τον υπολογιστή, κάνουν την αίτηση μαζί σου στο Κέντρο Κοινότητας του δήμου σου.",
    url: "https://www.gov.gr/el/services/1002207/epidoma-stegases",
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Επίδομα_Στέγασης"],
    rules: { home: ["rent"], cap: { single: [7000, 7000], married: [10500, 10500], kids: byKids((n) => Math.min(21000, 10500 + 3500 * n)) } },
  },
  {
    id: "epistrofi", slug: "epistrofi-enoikiou", cat: "housing", title: "Επιστροφή Ενοικίου", amount: "Έως 800 €",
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
    id: "foititiko", slug: "foititiko-stegastiko-epidoma", remind: ["2027-06-01", "Δες αν άνοιξαν οι αιτήσεις"], cat: "youth", title: "Φοιτητικό Στεγαστικό Επίδομα", amount: "1.500–2.500 €",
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
    id: "youthpass", slug: "youth-pass", remind: ["2027-04-01", "Ανοίγουν οι αιτήσεις"], cat: "youth", title: "Youth Pass", amount: "150 € τον χρόνο",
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
    id: "paidi", slug: "epidoma-paidiou-a21", remind: ["2027-01-15", "Τελευταία ημέρα για αίτηση"], cat: "family", title: "Επίδομα Παιδιού (Α21)", amount: "28–140 € τον μήνα",
    amountNote: "για κάθε παιδί", status: "open", deadline: "Έως 15 Ιανουαρίου 2027 για τα χρήματα του 2026",
    what: "Χρήματα για κάθε παιδί που μεγαλώνεις, που μπαίνουν στον λογαριασμό κάθε δύο μήνες. Το ποσό αλλάζει ανάλογα με το εισόδημα και το πόσα παιδιά έχεις.",
    who: "Για οικογένειες με παιδιά έως 18 χρονών, ή έως 24 αν σπουδάζουν. Το όριο εισοδήματος ανεβαίνει με κάθε παιδί. Πρέπει να ζεις μόνιμα στην Ελλάδα τα τελευταία 5 χρόνια, ή 12 αν είσαι από χώρα εκτός Ευρωπαϊκής Ένωσης.",
    docs: ["Κωδικοί Taxisnet", "Τελευταία φορολογική δήλωση", "ΑΜΚΑ των παιδιών", "Όνομα σχολείου, τάξη και αριθμός μητρώου του μαθητή", "IBAN"],
    steps: ["Κάνε πρώτα τη φορολογική σου δήλωση.", "Πάτησε το μπλε κουμπί και μπες στην πλατφόρμα Α21 με κωδικούς Taxisnet.", "Έλεγξε τα στοιχεία των παιδιών και του σχολείου τους.", "Κάνε οριστική υποβολή. Η προσωρινή αποθήκευση δεν αρκεί."],
    tip: "Χρειάζεται νέα αίτηση κάθε χρόνο. Οι αιτήσεις της νέας χρονιάς ανοίγουν συνήθως μεταξύ τέλους Φεβρουαρίου και αρχών Μαρτίου.",
    url: "https://www.gov.gr/el/services/1002214/epidoma-paidiou",
    phases: [["2027-01-15", "open"], ["2027-02-25", "soon", "Νέες αιτήσεις από τέλη Φεβρουαρίου"], ["9999-12-31", "check", "Νέα αίτηση κάθε χρόνο"]],
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Επίδομα_παιδιού"],
    rules: { family: ["kids"], cap: { kids: byKids((n) => 15000 * (1.25 + 0.25 * n), (n) => 15000 * (1.5 + 0.25 * n)) } },
  },
  {
    id: "gennisi", slug: "epidoma-gennisis", cat: "family", title: "Επίδομα Γέννησης", amount: "2.400 € και πάνω",
    amountNote: "ανάλογα με το πόσα παιδιά έχεις", status: "open", deadline: "Έως 3 μήνες μετά τη γέννα",
    what: "Χρήματα που παίρνει η μητέρα για κάθε παιδί που γεννιέται, σε δύο δόσεις. Είναι 2.400 € για το πρώτο, 2.700 € για το δεύτερο, 3.000 € για το τρίτο, 4.500 € για το τέταρτο και 1.000 € παραπάνω για κάθε επόμενο.",
    who: "Για σχεδόν όλες τις οικογένειες, γιατί το όριο εισοδήματος είναι ψηλό. Μητέρες από χώρα εκτός Ευρωπαϊκής Ένωσης πρέπει επίσης να ζουν νόμιμα στην Ελλάδα τα τελευταία 12 χρόνια.",
    docs: ["Κωδικοί Taxisnet της μητέρας", "ΑΜΚΑ του μωρού", "IBAN στο όνομα της μητέρας", "Τελευταία φορολογική δήλωση"],
    steps: ["Δήλωσε τη γέννηση στο ληξιαρχείο. Γίνεται και από το μαιευτήριο.", "Πες ότι θέλεις και το επίδομα την ώρα που κάνεις τη δήλωση.", "Αν δεν το ζήτησες τότε, κάνε την αίτηση από το gov.gr μέσα σε τρεις μήνες.", "Έλεγξε ότι το IBAN είναι σωστό."],
    url: "https://www.gov.gr/el/services/1001453/epidoma-genneses",
    tip: "Αν απέκτησες τέταρτο ή επόμενο παιδί μέσα στο 2026 με το παλιό ποσό, η διαφορά πληρώνεται χωρίς νέα αίτηση.",
    src: ["Εφημερίδα της Κυβερνήσεως, νόμος 5355/2026, άρθρο 23", "https://api.et.gr/apiFEK/1/2026/188/pdf"],
    rules: { extra: ["baby"], cap: { single: [60000, 60000], married: [70000, 70000], kids: byKids((n) => 40000 * (1.25 + 0.25 * n), (n) => 40000 * (1.5 + 0.25 * n)) } },
  },
  {
    id: "voucher", slug: "voucher-katartisis-dypa", cat: "work", title: "Voucher Κατάρτισης ΔΥΠΑ", amount: "5 € για κάθε ώρα μαθήματος",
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
    id: "anergia", slug: "epidoma-anergias", cat: "work", title: "Επίδομα Ανεργίας", amount: "Έως 565 € τον μήνα",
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
    id: "tourismos", slug: "koinonikos-tourismos", remind: ["2027-04-01", "Δες αν άνοιξαν οι αιτήσεις"], cat: "work", title: "Κοινωνικός Τουρισμός", amount: "Έως 6 νύχτες διακοπών",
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
    id: "thermansi", slug: "epidoma-thermansis", remind: ["2027-04-29", "Αν έκανες αίτηση: τελευταία ημέρα για αποδείξεις από ξύλα και πέλετ"], cat: "energy", title: "Επίδομα Θέρμανσης", amount: "100–1.560 €",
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
    id: "kot", slug: "koinoniko-timologio-reymatos", cat: "energy", title: "Φθηνότερο Ρεύμα (Κοινωνικό Τιμολόγιο)", amount: "Έκπτωση σε κάθε λογαριασμό",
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
    id: "eee", slug: "elachisto-eggyimeno-eisodima", cat: "income", title: "Ελάχιστο Εγγυημένο Εισόδημα", amount: "Έως 216 € τον μήνα",
    amountNote: "για ένα άτομο, +108 € για κάθε ενήλικο και +54 € για κάθε παιδί", status: "open", deadline: "Όλο τον χρόνο",
    what: "Μηνιαία βοήθεια για όσους έχουν πολύ μικρό ή καθόλου εισόδημα. Μαζί με τα χρήματα μπορεί να πάρεις βοήθεια για φάρμακα και για να βρεις δουλειά.",
    who: "Για νοικοκυριά που ζουν με πολύ λίγα χρήματα. Μετράει τι έβγαλες τους τελευταίους έξι μήνες.",
    docs: ["Κωδικοί Taxisnet", "ΑΜΚΑ για όλα τα άτομα του σπιτιού", "Μισθωτήριο ή λογαριασμός ρεύματος", "Κάρτα ανεργίας, αν δεν δουλεύεις", "IBAN"],
    steps: ["Πάτησε το μπλε κουμπί για να ανοίξει η σελίδα στο gov.gr.", "Συνδέσου με Taxisnet και δήλωσε ποιοι μένετε μαζί.", "Έλεγξε τα εισοδήματα που εμφανίζονται και υπόβαλε.", "Αν εγκριθείς, κάνε νέα αίτηση όταν λήξει η έγκριση."],
    tip: "Στο Κέντρο Κοινότητας του δήμου σου συμπληρώνουν την αίτηση μαζί σου, δωρεάν.",
    url: "https://www.gov.gr/org/opeka/epidomata/elakhisto-egguemeno-eisodema",
    src: ["TaxRevenue, ποσά Δεκεμβρίου 2026", "https://taxrevenue.gr/elaxisto-engyimeno-eisodima-dekemvrios-2026/"],
    rules: { cap: { single: [0, 2600], married: [0, 3900], kids: byKids(() => 0, (n) => 12 * (324 + 54 * n)) } },
  },
  {
    id: "syntaxi400", slug: "enischysi-syntaxiouchon", cat: "income", title: "Ετήσια Ενίσχυση Συνταξιούχων", amount: "400 €",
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
    id: "mitrotita", slug: "epidoma-mitrotitas-misthotes", cat: "family", title: "Επίδομα Μητρότητας για Εργαζόμενες", amount: "920 € τον μήνα",
    amountNote: "για έως 9 μήνες", status: "open", deadline: "Έως 60 ημέρες μετά τη λήξη της άδειας λοχείας",
    what: "Όταν τελειώσει η άδεια της γέννας, μπορείς να μείνεις με το μωρό έως 9 μήνες ακόμη και να πληρώνεσαι από τη ΔΥΠΑ. Το ποσό είναι ίσο με τον κατώτατο μισθό.",
    who: "Για μητέρες που δουλεύουν ως μισθωτές στον ιδιωτικό τομέα και είναι ασφαλισμένες στον ΕΦΚΑ.",
    docs: ["Κωδικοί Taxisnet", "Απόφαση του ΕΦΚΑ για το επίδομα κυοφορίας και λοχείας", "Στοιχεία του εργοδότη σου", "IBAN στο όνομά σου"],
    steps: ["Πάρε πρώτα το επίδομα κυοφορίας και λοχείας από τον ΕΦΚΑ.", "Πες στον εργοδότη σου ότι θα πάρεις την ειδική άδεια μητρότητας.", "Πάτησε το μπλε κουμπί και κάνε την αίτηση στο gov.gr.", "Κάν' το μέσα στην προθεσμία, γιατί μετά χάνεις το δικαίωμα."],
    tip: "Μπορείς να δώσεις έως 7 από τους μήνες στον πατέρα, αν δουλεύει κι εκείνος ως μισθωτός.",
    url: "https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/eidike-adeia-prostasias-metrotetas",
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Ειδική_Παροχή_Προστασίας_Μητρότητας"],
    rules: { extra: ["baby"], work: ["employee"] },
  },
  {
    id: "mitrotita-e", slug: "epidoma-mitrotitas-eleftheres-epaggelmaties", cat: "family", title: "Επίδομα Μητρότητας για Ελεύθερες Επαγγελματίες", amount: "920 € τον μήνα",
    amountNote: "για 9 μήνες", status: "open", deadline: "Έως 2 μήνες αφού πληρωθείς το επίδομα λοχείας",
    what: "Χρήματα κάθε μήνα μετά τη γέννα, ακόμη κι αν έχεις δική σου δουλειά. Το ποσό είναι ίσο με τον κατώτατο μισθό και το πληρώνει η ΔΥΠΑ.",
    who: "Για ελεύθερες επαγγελματίες, αυτοαπασχολούμενες και αγρότισσες που δεν χρωστούν εισφορές στον ΕΦΚΑ, ή τις έχουν ρυθμίσει.",
    docs: ["Κωδικοί Taxisnet", "Ασφαλιστική ενημερότητα από τον ΕΦΚΑ", "Απόφαση του ΕΦΚΑ για το επίδομα κυοφορίας και λοχείας", "IBAN στο όνομά σου"],
    steps: ["Πάρε πρώτα το επίδομα κυοφορίας και λοχείας από τον ΕΦΚΑ.", "Έλεγξε ότι δεν έχεις απλήρωτες εισφορές.", "Πάτησε το μπλε κουμπί και κάνε την αίτηση στο gov.gr.", "Μείνε ασφαλιστικά ενήμερη και τους 9 μήνες."],
    url: "https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/eidike-parokhe-prostasias-tes-metrotetas-gia-eleutheres-epaggelmaties-autoapaskholoumenes-kai-agrotisses",
    src: ["CNN Greece, ανακοίνωση ΔΥΠΑ", "https://www.cnn.gr/oikonomia/chrima/story/415399/epidoma-mitrotitas-anoikse-i-platforma-poies-miteres-dikaioyntai-anadromika"],
    rules: { extra: ["baby"], work: ["freelancer"] },
  },
  {
    id: "paidikoi", slug: "voucher-paidikou-stathmou", remind: ["2027-07-01", "Δες αν άνοιξαν οι αιτήσεις"], cat: "family", title: "Voucher Παιδικού Σταθμού", amount: "2.396–3.563 € τον χρόνο",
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
    id: "makroxronia", slug: "epidoma-makrochronia-anergon", cat: "work", title: "Επίδομα Μακροχρόνια Ανέργων", amount: "200 € τον μήνα",
    amountNote: "για έως 12 μήνες", status: "open", deadline: "Έως 2 μήνες αφού τελειώσει το επίδομα ανεργίας",
    what: "Συνέχεια της βοήθειας για όσους πήραν επίδομα ανεργίας 12 μήνες και δεν βρήκαν ακόμη δουλειά. Σταματά αν πιάσεις δουλειά.",
    who: "Για ανέργους από 20 έως 66 ετών με οικογενειακό εισόδημα έως 10.000 €, και 586 € παραπάνω για κάθε ανήλικο παιδί.",
    note: "Μόνο αν πήρες ήδη 12 μήνες επίδομα ανεργίας",
    docs: ["Κωδικοί Taxisnet", "Κάρτα ανεργίας σε ισχύ", "Τελευταίο εκκαθαριστικό της εφορίας", "Πιστοποιητικό οικογενειακής κατάστασης, αν έχεις παιδιά", "IBAN"],
    steps: ["Κράτα την κάρτα ανεργίας ενεργή χωρίς διακοπή.", "Μόλις τελειώσουν οι 12 μήνες, πάτησε το μπλε κουμπί.", "Συνδέσου με Taxisnet και υπόβαλε την αίτηση.", "Μην αργήσεις, γιατί μετά τους 2 μήνες χάνεται το δικαίωμα."],
    url: "https://www.gov.gr/el/services/1001273/epidoma-makrokhronion-anergon",
    src: ["gov.gr και ΚΕΠΕΑ/ΓΣΕΕ", "https://www.kepea.gr/article.php?id=2244"],
    rules: { work: ["unemployed"], cap: { single: [10000, 10000], married: [10000, 10000], kids: byKids((n) => 10000 + 586 * n) } },
  },
  {
    id: "anapiria", slug: "anapirika-epidomata", cat: "disability", title: "Αναπηρικά Επιδόματα", amount: "Από 338 € τον μήνα",
    amountNote: "ανάλογα με την πάθηση", status: "open", deadline: "Όλο τον χρόνο",
    what: "Μηνιαία βοήθεια για άτομα με σοβαρή αναπηρία, μικρά ή μεγάλα. Στις περισσότερες περιπτώσεις δεν παίζει ρόλο το εισόδημα.",
    who: "Για αναπηρία 67% και πάνω. Για διαβήτη τύπου 1 αρκεί το 50%, ενώ για νεφρική ανεπάρκεια τελικού σταδίου χρειάζεται 80%. Συνήθως δεν δίνεται αν δουλεύεις με ασφάλιση, αν παίρνεις σύνταξη ή αν παίρνεις ήδη παρόμοια παροχή.",
    docs: ["Απόφαση ΚΕΠΑ για το ποσοστό αναπηρίας", "Ταυτότητα ή διαβατήριο", "ΑΜΚΑ και ΑΦΜ", "IBAN"],
    steps: ["Αν δεν έχεις ποσοστό αναπηρίας, κάνε πρώτα αίτηση στο ΚΕΠΑ, από το epan.gov.gr ή στο ΚΕΠ.", "Κλείσε ραντεβού στο Κέντρο Κοινότητας του δήμου σου.", "Πήγαινε με την απόφαση του ΚΕΠΑ. Η αίτηση γίνεται εκεί μαζί με τον υπάλληλο.", "Κράτα τον αριθμό της αίτησης. Η απάντηση μπορεί να πάρει μήνες."],
    tip: "Τα ποσά αυξάνονται κάθε χρόνο από την 1η Ιανουαρίου 2027, μαζί με τις συντάξεις. Όσοι παίρνουν αναπηρικό επίδομα, παίρνουν και 400 € κάθε Νοέμβριο χωρίς αίτηση.",
    infoOnly: true,
    url: "https://mitos.gov.gr/index.php/ΔΔ:Χορήγηση_οικονομικής_ενίσχυσης_ατόμων_με_βαριά_αναπηρία",
    src: ["ΟΠΕΚΑ, βαριά αναπηρία", "https://opeka.gov.gr/atoma-me-anapiria/anapirika-epidomata/programmata-oikonomikis-enischysis-atomon-me-varia-anapiria/"],
    rules: { extra: ["disability"] },
  },
  {
    id: "anasfalistoi", slug: "syntaxi-anasfaliston-yperilikon", cat: "income", title: "Σύνταξη Ανασφάλιστων Υπερηλίκων", amount: "Έως 418,95 € τον μήνα",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Μηνιαία βοήθεια για ηλικιωμένους που δεν έχουν ένσημα για σύνταξη. Όποιος παίρνει πολύ μικρή σύνταξη μπορεί να πάρει τη διαφορά.",
    who: "Από 67 ετών, με εισόδημα έως 4.320 € τον χρόνο (ένα άτομο) ή 8.640 € (ζευγάρι) και ακίνητα έως 90.000 €. Πρέπει να ζεις μόνιμα στην Ελλάδα τουλάχιστον 15 χρόνια.",
    note: "Μόνο αν είσαι 67 και πάνω",
    docs: ["Ταυτότητα ή διαβατήριο", "ΑΜΚΑ και ΑΦΜ", "Πιστοποιητικό οικογενειακής κατάστασης", "Στοιχεία εισοδήματος και ακινήτων", "IBAN στο όνομά σου"],
    steps: ["Τηλεφώνησε στον δήμο σου και ζήτησε το Κέντρο Κοινότητας.", "Ρώτα ποια χαρτιά χρειάζονται για τη δική σου περίπτωση.", "Πήγαινε στο ραντεβού. Η αίτηση γίνεται εκεί.", "Κράτα αντίγραφο και τον αριθμό της αίτησης."],
    tip: "Ολόκληρο το ποσό το παίρνει όποιος ζει στην Ελλάδα τουλάχιστον 35 χρόνια. Για λιγότερα χρόνια είναι μικρότερο. Η αίτηση γίνεται στο Κέντρο Κοινότητας και όχι από το σπίτι.",
    infoOnly: true, url: "https://opeka.gov.gr/anasfalistoi-yperilikes/epidoma-koinonikis-allilengyis-anasfaliston-yperilikon/",
    src: ["ΟΠΕΚΑ, ανασφάλιστοι υπερήλικες", "https://opeka.gov.gr/anasfalistoi-yperilikes/epidoma-koinonikis-allilengyis-anasfaliston-yperilikon/nomothesia/"],
    rules: { age: ["65+"], work: ["none", "unemployed", "freelancer"], cap: { single: [4320, 4320], married: [8640, 8640], kids: [4320, 8640] } },
  },
  {
    id: "karta", slug: "karta-anergias", cat: "paperwork", title: "Ψηφιακή Κάρτα Ανεργίας", amount: "Δωρεάν λεωφορεία και εκπτώσεις",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Βγάζεις και ανανεώνεις την κάρτα ανεργίας από το κινητό, χωρίς να πας στη ΔΥΠΑ. Με αυτήν μπορείς να ζητήσεις δωρεάν μετακινήσεις σε Αθήνα και Θεσσαλονίκη, και άλλες παροχές.",
    who: "Για όποιον δεν δουλεύει και ψάχνει δουλειά.",
    docs: ["Κωδικοί Taxisnet ή κωδικοί ΔΥΠΑ", "Ταυτότητα ή διαβατήριο"],
    steps: ["Πάτησε το μπλε κουμπί για να ανοίξει η σελίδα στο gov.gr.", "Κάνε εγγραφή με τους κωδικούς Taxisnet.", "Αποθήκευσε την κάρτα στο κινητό με την εφαρμογή Gov.gr Wallet.", "Ανανέωσέ την κάθε 3 μήνες, τις τελευταίες 20 ημέρες πριν λήξει."],
    url: "https://www.gov.gr/el/services/1001283/ekdose-deltiou-anergias",
    tip: "Η κάρτα δεν φέρνει μόνη της το επίδομα ανεργίας. Θέλει ξεχωριστή αίτηση μέσα σε 60 ημέρες από την απόλυση.",
    src: ["Μίτος, Εθνικό Μητρώο Διαδικασιών", "https://mitos.gov.gr/index.php/ΔΔ:Έκδοση_δελτίου_ανεργίας"],
    rules: { work: ["unemployed"] },
  },
  {
    id: "exousiodotisi", slug: "exousiodotisi-gov-gr", cat: "paperwork", title: "Εξουσιοδότηση Χωρίς Ουρά", amount: "Δωρεάν, σε 10 λεπτά",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Δίνεις σε κάποιον δικό σου την άδεια να κάνει μια δουλειά για σένα, χωρίς να πας στο ΚΕΠ. Το έγγραφο βγαίνει αμέσως και ισχύει σαν να είχε σφραγίδα.",
    who: "Για όλους. Βοηθά πολύ όσους δυσκολεύονται να μετακινηθούν.",
    docs: ["Κωδικοί Taxisnet ή κωδικοί της τράπεζάς σου", "Κινητό, για τον κωδικό επιβεβαίωσης", "Ονοματεπώνυμο και ΑΦΜ του ανθρώπου που εξουσιοδοτείς"],
    steps: ["Πάτησε το μπλε κουμπί για να ανοίξει η υπηρεσία στο gov.gr.", "Συνδέσου με Taxisnet ή με τους κωδικούς της τράπεζάς σου.", "Γράψε ποιον εξουσιοδοτείς και για ποια δουλειά.", "Βάλε τον κωδικό που θα έρθει στο κινητό και κατέβασε το έγγραφο."],
    url: "https://www.gov.gr/org/grnet/ellenes-tou-exoterikou/ekdose-exousiodoteses",
    src: ["gov.gr", "https://www.gov.gr/org/grnet/ellenes-tou-exoterikou/ekdose-exousiodoteses"],
    rules: {},
  },
  {
    id: "syntagi", slug: "ayli-syntagografisi", cat: "health", title: "Συνταγές Γιατρού στο Κινητό", amount: "Χωρίς χαρτί και μετακίνηση",
    status: "open", deadline: "Όλο τον χρόνο",
    what: "Ο γιατρός σού στέλνει τη συνταγή με μήνυμα ή email. Πηγαίνεις στο φαρμακείο με το κινητό και τον ΑΜΚΑ σου.",
    who: "Για όλους όσοι έχουν ΑΜΚΑ.",
    docs: ["ΑΜΚΑ", "Αριθμός κινητού ή email", "Κωδικοί Taxisnet, μόνο για την πρώτη φορά"],
    steps: ["Πάτησε το μπλε κουμπί για να ανοίξει η υπηρεσία στο gov.gr.", "Συνδέσου και δήλωσε το κινητό ή το email σου.", "Ζήτησε από τον γιατρό να σου στέλνει τις συνταγές ηλεκτρονικά.", "Δείξε το μήνυμα στο φαρμακείο."],
    tip: "Αν χάσεις το μήνυμα, ο φαρμακοποιός βρίσκει τη συνταγή με τον ΑΜΚΑ σου και έναν κωδικό που έρχεται στο κινητό.",
    url: "https://www.gov.gr/ipiresies/ugeia-kai-pronoia/phakelos-ugeias/aule-suntagographese",
    src: ["gov.gr", "https://www.gov.gr/ipiresies/ugeia-kai-pronoia/phakelos-ugeias/aule-suntagographese"],
    rules: {},
  },
];

// Αγγλικά κείμενα των παροχών.
const BENEFIT_EN = {
 "stegasi": {
  "title": "Rent Benefit",
  "amount": "€70–210 a month",
  "deadline": "All year round",
  "what": "Money every month to help you pay the rent for your home. The more people live with you, the higher the amount.",
  "who": "For people who rent the home they live in and earn up to €7,000 a year (one person), plus €3,500 for each additional member. You must have lived permanently in Greece for the last 5 years, or 12 if you are from a country outside the European Union.",
  "docs": [ "Taxisnet codes", "Valid electronic lease", "Latest tax return", "IBAN bank account number in your name", "School attendance certificate, if you have children at school" ],
  "steps": [ "Press the blue button to open the page on gov.gr.", "Log in with your Taxisnet codes.", "Check that the people in your home and the lease are correct.", "Enter your IBAN and submit. Approval lasts 6 months, then you apply again." ],
  "tip": "If computers are difficult for you, the Community Centre of your municipality will apply with you.",
  "src": "Mitos, National Registry of Procedures"
 },
 "epistrofi": {
  "title": "Rent Refund",
  "amount": "Up to €800",
  "amountNote": "+€50 for each child",
  "deadline": "Every November",
  "what": "The State gives you back one month's rent a year. It goes straight into your account, as long as you have declared your rent to the tax office.",
  "who": "For tenants with a family income of up to €25,000 (single) or €35,000 (married), plus €5,000 for each child.",
  "docs": [ "Tax return with the rent you pay filled in", "Electronic lease", "IBAN registered on myAADE", "Proof that you pay your rent through a bank" ],
  "steps": [ "When you file your tax return, enter how much rent you paid and the details of the home.", "Log in to myAADE and check that your IBAN is correct.", "Pay your rent through a bank, not in cash.", "In November, check whether the money has arrived." ],
  "tip": "If you forgot to declare your rent, you can correct your tax return. Ask your accountant or the tax office.",
  "src": "Odigos tou Politi (citizen's guide)"
 },
 "foititiko": {
  "title": "Student Housing Benefit",
  "amount": "€1,500–2,500",
  "amountNote": "once for each year of studies",
  "deadline": "Usually 1 to 30 June",
  "note": "Only if you study in another city",
  "what": "Help with rent for people studying away from home. The amount depends on the city and on whether you share a flat with another student.",
  "who": "For students who rent in a different city from the one where their parents live. Family income must be up to €30,000, plus €3,000 for each child after the first.",
  "docs": [ "Taxisnet codes", "Lease for at least 6 months", "Student ID card", "The family's tax return", "IBAN bank account number" ],
  "steps": [ "Wait for the Ministry of Education to announce that applications are open.", "Go to the student housing benefit website with Taxisnet codes.", "Fill in the details of your school and your home.", "Make the final submission and save your application." ],
  "tip": "From the second year on, you must have passed at least half of the previous year's courses.",
  "remind": "Check if applications are open",
  "src": "Mitos, National Registry of Procedures"
 },
 "youthpass": {
  "title": "Youth Pass",
  "amount": "€150 a year",
  "deadline": "Every year, 1 April to 15 May",
  "note": "Only if you are 18 or 19",
  "what": "A digital card with money for travel, cinema, theatre, books and the gym. You use it from your phone like a normal card.",
  "who": "For young people who turned 18 or 19 by the end of the previous year. Income does not matter.",
  "docs": [ "Taxisnet codes in your own name", "Mobile phone and email", "Registration in the National Contact Registry" ],
  "steps": [ "If you don't have Taxisnet codes, get them now.", "When the platform opens, go to vouchers.gov.gr.", "Choose the bank that will issue the card. You don't need to be its customer.", "Add the card to your phone once you are approved." ],
  "tip": "You apply once. In the second year the money arrives automatically.",
  "remind": "Applications open",
  "src": "Taxheaven, ministry announcement"
 },
 "paidi": {
  "title": "Child Benefit (A21)",
  "amount": "€28–140 a month",
  "amountNote": "for each child",
  "deadline": "Until 15 January 2027 for the 2026 money",
  "what": "Money for each child you are raising, paid into your account every two months. The amount depends on your income and how many children you have.",
  "who": "For families with children up to 18, or up to 24 if they are studying. The income limit goes up with each child. You must have lived permanently in Greece for the last 5 years, or 12 if you are from a country outside the European Union.",
  "docs": [ "Taxisnet codes", "Latest tax return", "The children's AMKA numbers", "School name, class and pupil registration number", "IBAN bank account number" ],
  "steps": [ "File your tax return first.", "Press the blue button and enter the A21 platform with Taxisnet codes.", "Check the details of your children and their school.", "Make the final submission. Saving a draft is not enough." ],
  "tip": "You need a new application every year. The new year's applications usually open between late February and early March.",
  "phases": [ null, "New applications from late February", "New application every year" ],
  "remind": "Last day to apply",
  "src": "Mitos, National Registry of Procedures"
 },
 "gennisi": {
  "title": "Birth Benefit",
  "amount": "€2,400 and up",
  "amountNote": "depending on how many children you have",
  "deadline": "Up to 3 months after the birth",
  "what": "Money the mother receives for each child born, in two payments. It is €2,400 for the first child, €2,700 for the second, €3,000 for the third, €4,500 for the fourth and €1,000 more for each one after that.",
  "who": "For almost all families, because the income limit is high. Mothers from countries outside the European Union must also have lived legally in Greece for the last 12 years.",
  "docs": [ "The mother's Taxisnet codes", "The baby's AMKA", "IBAN bank account number in the mother's name", "Latest tax return" ],
  "steps": [ "Register the birth at the registry office. The maternity hospital can do it too.", "Say that you also want the benefit when you register the birth.", "If you didn't ask then, apply on gov.gr within three months.", "Check that the IBAN is correct." ],
  "tip": "If you had a fourth or later child in 2026 and got the old amount, the difference is paid without a new application.",
  "src": "Government Gazette, Law 5355/2026, article 23"
 },
 "voucher": {
  "title": "DYPA Training Voucher",
  "amount": "€5 for each hour of class",
  "deadline": "Each programme has its own date",
  "what": "You attend a free course, usually from home, and get paid when you finish it. At the end you take an exam and get a certificate.",
  "who": "For unemployed people with an unemployment card and, in some rounds, for employees.",
  "docs": [ "Taxisnet codes", "Valid unemployment card or your job details", "School or university certificate", "IBAN bank account number" ],
  "steps": [ "See which programmes are open on voucher.gov.gr.", "Apply to join the list and keep your code.", "Choose a course and a training centre.", "Finish the lessons and take the exam to get paid." ],
  "tip": "In the 2026 programmes the amount was €400 to €2,000, depending on the hours. You never pay to join. If someone asks you for money, do not go ahead.",
  "src": "Alfavita, DYPA announcement"
 },
 "anergia": {
  "title": "Unemployment Benefit",
  "amount": "Up to €565 a month",
  "amountNote": "for 5 to 12 months",
  "deadline": "Up to 60 days after losing the job",
  "note": "Only if you recently stopped working",
  "what": "Monthly help when you lose your job, until you find the next one. It lasts 5 to 12 months, depending on how long you worked.",
  "who": "For people who were dismissed or whose contract ended, and who have enough insured working days. If you resigned yourself, you usually can't get it.",
  "docs": [ "Taxisnet codes", "Dismissal or end-of-contract document", "AMKA (social security number)", "Proof of address, such as an electricity bill", "IBAN bank account number" ],
  "steps": [ "First register as unemployed with DYPA and get an unemployment card.", "On gov.gr, search for «τακτική επιδότηση ανεργίας» (regular unemployment benefit).", "Fill in the application within 60 days. After that you lose the right to it.", "Report to DYPA whenever you are asked, so that payments don't stop." ],
  "src": "Taxheaven and Mitos"
 },
 "tourismos": {
  "title": "Social Tourism (subsidised holidays)",
  "amount": "Up to 6 nights of holiday",
  "amountNote": "and more in certain areas",
  "deadline": "New applications in spring 2027",
  "what": "You go on holiday to a hotel and the State pays a large part of the stay. You pay only a small amount.",
  "who": "For insured employees and for unemployed people with a card. If there are many applications, people with lower income and children go first.",
  "docs": [ "Taxisnet codes", "Latest tax return", "AMKA for you and your family members", "Unemployment card, if you are unemployed" ],
  "steps": [ "Apply on gov.gr when it opens. The first days go by the last digit of your tax number (AFM).", "Wait for the results from DYPA.", "Choose a hotel from the DYPA list and book directly with it.", "Show your voucher number when you arrive." ],
  "tip": "If you applied and were approved in spring 2026, your voucher is still valid.",
  "remind": "Check if applications are open",
  "src": "gov.gr"
 },
 "thermansi": {
  "title": "Heating Benefit",
  "amount": "€100–1,560",
  "amountNote": "depending on the area and the fuel",
  "deadline": "Ended on 4 December 2026",
  "what": "Help to heat your home in winter with oil, gas, electricity, firewood or pellets. You get more in colder areas.",
  "who": "For income up to €16,000 (single) or €24,000 (married), plus €5,000 for each child.",
  "docs": [ "Taxisnet codes", "Electricity supply number", "Invoices or receipts for gas, firewood or pellets", "IBAN registered on myAADE" ],
  "steps": [ "Log in to myAADE and open the «myΘέρμανση» (myThermansi) app.", "Fill in the details of your home and the type of heating.", "Make the final submission before the deadline.", "Add your receipts as you buy fuel." ],
  "tip": "Already applied? For firewood and pellets you must enter the receipts by 29 April 2027.",
  "remind": "If you applied: last day to enter firewood and pellet receipts",
  "src": "TaxRevenue, based on decision A.1230/2026"
 },
 "kot": {
  "title": "Cheaper Electricity (Social Tariff, KOT)",
  "amount": "Discount on every bill",
  "deadline": "All year round, renewed every summer",
  "what": "You pay less for electricity in the home you live in. The discount appears directly on your bill.",
  "who": "For income up to €9,000 (one person), €13,500 (couple) or €18,000 (couple with two children). There is also a limit on how much electricity you use.",
  "docs": [ "Taxisnet codes", "Electricity supply number (shown on the bill)", "Electricity bill in your name or your spouse's name", "Latest tax return" ],
  "steps": [ "Take a recent electricity bill and find the supply number.", "Go to the IDIKA page with Taxisnet codes.", "Give permission for your details to be checked.", "Enter the supply number and submit the application." ],
  "src": "Selectra, 2026 criteria"
 },
 "eee": {
  "title": "Minimum Guaranteed Income",
  "amount": "Up to €216 a month",
  "amountNote": "for one person, +€108 for each adult and +€54 for each child",
  "deadline": "All year round",
  "what": "Monthly help for people with very little or no income. Along with the money you may get help with medicines and with finding a job.",
  "who": "For households living on very little money. What you earned in the last six months counts.",
  "docs": [ "Taxisnet codes", "AMKA for everyone in the home", "Lease or electricity bill", "Unemployment card, if you don't work", "IBAN bank account number" ],
  "steps": [ "Press the blue button to open the page on gov.gr.", "Log in with Taxisnet and declare who lives with you.", "Check the income shown and submit.", "If you are approved, apply again when the approval ends." ],
  "tip": "The Community Centre of your municipality fills in the application with you, for free.",
  "src": "TaxRevenue, December 2026 amounts"
 },
 "syntaxi400": {
  "title": "Yearly Support for Pensioners",
  "amount": "€400",
  "amountNote": "once a year",
  "deadline": "Every November",
  "what": "Money paid to pensioners every November without applying. It goes into the same account as the pension.",
  "who": "For pensioners who turned 65 by the end of the previous year, with no income limit. People with disabilities, uninsured elderly people and people over 60 who only have a widow's pension get it too.",
  "docs": [ "No documents needed", "Just check that the account where you receive your pension is active" ],
  "steps": [ "Look at your bank account at the end of November.", "If the money has not arrived, call EFKA on 1555.", "Have your AMKA with you." ],
  "tip": "Nobody will call you to ask for passwords. If it happens, hang up.",
  "src": "Odigos tou Politi (citizen's guide)"
 },
 "mitrotita": {
  "title": "Maternity Benefit for Employees",
  "amount": "€920 a month",
  "amountNote": "for up to 9 months",
  "deadline": "Up to 60 days after postnatal leave ends",
  "what": "When your birth leave ends, you can stay with your baby for up to 9 more months and be paid by DYPA. The amount equals the minimum wage.",
  "who": "For mothers who work as employees in the private sector and are insured with EFKA.",
  "docs": [ "Taxisnet codes", "EFKA decision for the pregnancy and maternity allowance", "Your employer's details", "IBAN bank account number in your name" ],
  "steps": [ "First get the pregnancy and maternity allowance from EFKA.", "Tell your employer you will take the special maternity leave.", "Press the blue button and apply on gov.gr.", "Do it before the deadline, or you lose the right to it." ],
  "tip": "You can give up to 7 of the months to the father, if he also works as an employee.",
  "src": "Mitos, National Registry of Procedures"
 },
 "mitrotita-e": {
  "title": "Maternity Benefit for Self-employed Women",
  "amount": "€920 a month",
  "amountNote": "for 9 months",
  "deadline": "Up to 2 months after your maternity allowance is paid",
  "what": "Money every month after the birth, even if you run your own business. The amount equals the minimum wage and is paid by DYPA.",
  "who": "For self-employed women, freelancers and women farmers who owe no contributions to EFKA, or have an arrangement to pay them.",
  "docs": [ "Taxisnet codes", "Proof from EFKA that your contributions are paid", "EFKA decision for the pregnancy and maternity allowance", "IBAN bank account number in your name" ],
  "steps": [ "First get the pregnancy and maternity allowance from EFKA.", "Check that you have no unpaid contributions.", "Press the blue button and apply on gov.gr.", "Keep your contributions paid for all 9 months." ],
  "src": "CNN Greece, DYPA announcement"
 },
 "paidikoi": {
  "title": "Nursery Voucher",
  "amount": "€2,396–3,563 a year",
  "amountNote": "paid to the nursery",
  "deadline": "New applications usually in July",
  "what": "The State pays the nursery for your baby or toddler. You choose a nursery from the programme's list.",
  "who": "For children from 2 months to 4 years old. With up to two children, income must be up to €37,000. With three or more there is no limit for the reduced amount.",
  "docs": [ "Taxisnet codes", "Both parents' tax return", "The child's AMKA", "Disability certificate, if there is one" ],
  "steps": [ "From June, check eetaa.gr to see if applications are open.", "Apply on the days that match your tax number (AFM).", "Wait for the results and keep your code.", "Enrol at a nursery that takes part." ],
  "tip": "For older children there is a similar voucher for after-school creative centres (KDAP).",
  "remind": "Check if applications are open",
  "src": "ESPA Epidotoumena, 2nd call 2026-2027"
 },
 "makroxronia": {
  "title": "Long-term Unemployment Benefit",
  "amount": "€200 a month",
  "amountNote": "for up to 12 months",
  "deadline": "Up to 2 months after unemployment benefit ends",
  "note": "Only if you already got 12 months of unemployment benefit",
  "what": "Further help for people who received unemployment benefit for 12 months and still have no job. It stops if you start working.",
  "who": "For unemployed people aged 20 to 66 with a family income of up to €10,000, plus €586 for each child under 18.",
  "docs": [ "Taxisnet codes", "Valid unemployment card", "Latest tax statement", "Family status certificate, if you have children", "IBAN bank account number" ],
  "steps": [ "Keep your unemployment card active without a break.", "As soon as the 12 months end, press the blue button.", "Log in with Taxisnet and submit the application.", "Don't delay: after 2 months you lose the right to it." ],
  "src": "gov.gr and KEPEA/GSEE"
 },
 "anapiria": {
  "title": "Disability Benefits",
  "amount": "From €338 a month",
  "amountNote": "depending on the condition",
  "deadline": "All year round",
  "what": "Monthly help for people of any age with a serious disability. In most cases income does not matter.",
  "who": "For a disability of 67% or more. For type 1 diabetes 50% is enough, while end-stage kidney failure needs 80%. It is usually not paid if you have an insured job, get a pension or already receive a similar benefit.",
  "docs": [ "KEPA decision with your disability percentage", "ID card or passport", "AMKA and AFM (tax number)", "IBAN bank account number" ],
  "steps": [ "If you don't have a disability percentage, first apply to KEPA through epan.gov.gr or at a KEP.", "Book an appointment at the Community Centre of your municipality.", "Take the KEPA decision with you. You apply there, together with the staff.", "Keep the application number. The answer may take months." ],
  "tip": "The amounts go up every year from 1 January 2027, together with pensions. People who get a disability benefit also get €400 every November without applying.",
  "src": "OPEKA, severe disability"
 },
 "anasfalistoi": {
  "title": "Pension for Uninsured Elderly People",
  "amount": "Up to €418.95 a month",
  "deadline": "All year round",
  "note": "Only if you are 67 or older",
  "what": "Monthly help for elderly people who don't have enough insured days for a pension. If you get a very small pension, you may be paid the difference.",
  "who": "From age 67, with income up to €4,320 a year (one person) or €8,640 (couple) and property up to €90,000. You must have lived permanently in Greece for at least 15 years.",
  "docs": [ "ID card or passport", "AMKA and AFM (tax number)", "Family status certificate", "Proof of income and property", "IBAN bank account number in your name" ],
  "steps": [ "Call your municipality and ask for the Community Centre.", "Ask which documents you need in your case.", "Go to the appointment. You apply there.", "Keep a copy and the application number." ],
  "tip": "You get the full amount if you have lived in Greece for at least 35 years. For fewer years it is lower. You apply at the Community Centre, not from home.",
  "src": "OPEKA, uninsured elderly people"
 },
 "karta": {
  "title": "Digital Unemployment Card",
  "amount": "Free buses and discounts",
  "deadline": "All year round",
  "what": "Get and renew your unemployment card from your phone, without going to DYPA. With it you can ask for free public transport in Athens and Thessaloniki, and other benefits.",
  "who": "For anyone who is out of work and looking for a job.",
  "docs": [ "Taxisnet or DYPA codes", "ID card or passport" ],
  "steps": [ "Press the blue button to open the page on gov.gr.", "Register with your Taxisnet codes.", "Save the card on your phone with the Gov.gr Wallet app.", "Renew it every 3 months, in the last 20 days before it expires." ],
  "tip": "The card alone does not bring you unemployment benefit. That needs a separate application within 60 days of losing your job.",
  "src": "Mitos, National Registry of Procedures"
 },
 "exousiodotisi": {
  "title": "Authorisation Without Queues",
  "amount": "Free, in 10 minutes",
  "deadline": "All year round",
  "what": "You give someone you trust permission to do something for you, without going to a KEP. The document is issued at once and is as valid as a stamped one.",
  "who": "For everyone. It helps a lot if you find it hard to travel.",
  "docs": [ "Taxisnet codes or your online banking codes", "Mobile phone, for the confirmation code", "Full name and tax number (AFM) of the person you authorise" ],
  "steps": [ "Press the blue button to open the service on gov.gr.", "Log in with Taxisnet or your online banking codes.", "Write who you authorise and what for.", "Enter the code sent to your phone and download the document." ],
  "src": "gov.gr"
 },
 "syntagi": {
  "title": "Prescriptions on Your Phone",
  "amount": "No paper, no trips",
  "deadline": "All year round",
  "what": "Your doctor sends you the prescription by text message or email. You go to the pharmacy with your phone and your AMKA.",
  "who": "For everyone who has an AMKA.",
  "docs": [ "AMKA (social security number)", "Mobile number or email", "Taxisnet codes, only the first time" ],
  "steps": [ "Press the blue button to open the service on gov.gr.", "Log in and enter your mobile number or email.", "Ask your doctor to send your prescriptions electronically.", "Show the message at the pharmacy." ],
  "tip": "If you lose the message, the pharmacist can find the prescription with your AMKA and a code sent to your phone.",
  "src": "gov.gr"
 },
 "teli": {
  "title": "Road Tax 2027",
  "amount": "The amount depends on the vehicle",
  "deadline": "Until 31 December 2026, with no fine",
  "phases": [
   "Until 31 December 2026, with no fine",
   "Until 31 January 2027, with a 25% fine",
   "Until 28 February 2027, with a 50% fine",
   "Late, with a 100% fine"
  ],
  "what": "This is not a benefit. It is the tax you pay every year for your car or motorbike. We put it here so that you don't have to pay a fine.",
  "who": "For anyone with a car or motorbike on the road. If you are late, you pay 25% more in January, 50% more in February and double from 1 March. The smallest fine is €30.",
  "docs": [
   "Number plate",
   "Taxisnet codes, or the AFM (tax number) shown on the vehicle registration",
   "Bank card or online banking codes"
  ],
  "steps": [
   "Log in to myAADE and open myCAR.",
   "Choose road tax and download the notice for 2027.",
   "Pay with the payment code or the QR code, through your bank, your phone or the post office (ELTA).",
   "Keep the receipt. You don't need a sticker on the windscreen."
  ],
  "tip": "Watch out for scams. Do not pay through a link sent by SMS or email. Go to myAADE yourself.",
  "remind": "Last day with no fine",
  "src": "SocialTax, road tax 2027"
 },
 "akinisia": {
  "title": "Taking a Vehicle off the Road",
  "amount": "You don't pay road tax",
  "deadline": "Until 31 December 2026 for 2027",
  "phases": [
   null,
   "Ended on 31 December 2026 for 2027"
  ],
  "note": "Only if you won't drive the vehicle",
  "what": "You declare online that your car or motorbike will stay off the road. That way you don't pay road tax. You keep the number plates.",
  "who": "For cars and motorbikes kept in a closed or fenced space. If the vehicle has another owner too, they must also agree in the app.",
  "docs": [
   "Taxisnet codes",
   "Number plate",
   "Vehicle registration and plates in your possession",
   "Address of the place where the vehicle will stay"
  ],
  "steps": [
   "Log in to myAADE and open myCAR.",
   "Choose digital immobilisation and enter the number plate.",
   "Enter the address of the place and submit.",
   "If there is a co-owner, ask them to approve it in their own myAADE."
  ],
  "tip": "If you drive it while it is declared off the road, the fine is €10,000. Once a year, from 1 April, you can put it back on the road and pay only for the months you want.",
  "remind": "Last day to declare the vehicle off the road",
  "src": "AADE, frequently asked questions about myCAR"
 },
 "teli-amea": {
  "title": "Road Tax Exemption for Disability",
  "amount": "No road tax for one car",
  "deadline": "All year round",
  "note": "It does not cover every disability",
  "what": "People with certain disabilities pay no road tax for their car. You now apply through myCAR.",
  "who": "For people whose KEPA decision says they are entitled to the exemption. The car usually has to be up to 1,650 cc and belong fully to the person with the disability, or to the parent in the case of a minor.",
  "docs": [
   "Taxisnet codes",
   "Valid KEPA decision",
   "Vehicle registration",
   "The child's AMKA, if you apply for a minor"
  ],
  "steps": [
   "Read the KEPA decision and see whether it mentions the exemption.",
   "Log in to myAADE and open myCAR.",
   "Make the exemption request and choose the car.",
   "If the decision is from before 16 September 2022, send the application through “My Requests” on myAADE."
  ],
  "tip": "The exemption counts from the year the KEPA decision starts. For help call 1521, free of charge.",
  "src": "AADE, press release 4/2/2026"
 },
 "enfia": {
  "title": "Property Tax (ENFIA) Reduction",
  "amount": "10% to 100% less tax",
  "deadline": "Every year, with the ENFIA tax notice",
  "note": "Only if one of the cases in the guide applies to you",
  "what": "You pay less tax on your home, or none at all. Most reductions are applied automatically, if your details at the tax office are correct.",
  "who": "Half tax: income up to €9,000, plus €1,000 for a spouse and each child, buildings up to 150 sq m and property worth up to €85,000 (single) or up to €200,000 (with two children). No tax: with three children or an 80% disability, and income up to €12,000, with the same increase. In 2027 there is also no tax on a main home in small villages outside Attica.",
  "docs": [
   "Taxisnet codes",
   "E9 property form with correct details",
   "Tax return",
   "Home insurance policy, if you have one"
  ],
  "steps": [
   "Log in to myAADE and check that your E9 form is correct.",
   "File your tax return on time.",
   "If you have home insurance, check that it covers earthquake, fire and flood.",
   "When the tax notice comes out, usually in March, check that the reduction is there."
  ],
  "tip": "A home insured against earthquake, fire and flood gets a 20% reduction, or 10% if it is worth more than €500,000. This one does not depend on income.",
  "src": "TaxRevenue, ENFIA 2027 reductions"
 },
 "ntantades": {
  "title": "Neighbourhood Nannies",
  "amount": "€300–500 a month",
  "amountNote": "for each child",
  "deadline": "While funds last, until 31 December 2028",
  "note": "Only for a child aged 2 months to 2.5 years",
  "what": "Money to pay a nanny who looks after your baby at home while you work or study.",
  "who": "For mothers, and for fathers who have sole custody. Your own income, not the whole family's, must be up to €24,000 with one child or €27,000 with two. With three or more there is no limit. You can't get it while you are on maternity leave for the same child.",
  "docs": [
   "Taxisnet codes",
   "Latest tax assessment",
   "Your AMKA and the child's AMKA",
   "Job or study details, or unemployment card",
   "IBAN in your name"
  ],
  "steps": [
   "Press the blue button and log in with Taxisnet.",
   "Make one application for each child.",
   "Once approved, choose a nanny from the list for your area and make the agreement on the platform.",
   "Every month pay the nanny with an ergosimo (work voucher) and claim the money back."
  ],
  "tip": "With a full-time job you get €500. With a part-time job or studies you get €300. Unemployed parents get €300 for up to 3 months.",
  "src": "TaxRevenue, based on the June 2026 call"
 },
 "prolamvano": {
  "title": "Free Preventive Health Checks",
  "amount": "Free, even without insurance",
  "deadline": "The tests are opening step by step",
  "what": "Tests that help find a health problem early, at no cost. This is the “Prolamvano” programme of the Ministry of Health.",
  "who": "With an AMKA number and depending on age. Mammogram: women 45 to 74. Pap or HPV test: women 21 to 65. Bowel test: men and women 50 to 69. Heart check: 30 to 70.",
  "docs": [
   "AMKA (social security number)",
   "Mobile phone with e-prescriptions activated, to receive the message"
  ],
  "steps": [
   "Activate e-prescriptions, if you haven't already.",
   "Wait for the SMS with the referral or go to the official page with your AMKA.",
   "Book an appointment at a participating centre.",
   "Go with your AMKA. You pay nothing."
  ],
  "tip": "Mammograms started again on 13 October 2026. If you already have a symptom, don't wait for the message. Talk to a doctor.",
  "src": "Information site enimeroi.gr, 1/10/2026"
 },
 "anakainisi": {
  "title": "Home Renovation Grant",
  "amount": "Up to €36,000",
  "amountNote": "70% to 95% of the cost",
  "deadline": "Until 11 January 2027 for empty homes",
  "phases": [
   null
  ],
  "note": "For now, only if you already have an Eligibility Certificate",
  "what": "The State pays a large part of the cost of fixing up an old home. It is now accepting applications for empty homes. A new call will come out for homes that people live in.",
  "who": "For owners of a home with a building permit up to 1990 and up to 120 sq m, with income up to €25,000 (one person) or €35,000 (family). The limit goes up by €5,000 for each child after the first. The property you own also counts.",
  "docs": [
   "Taxisnet codes",
   "Eligibility Certificate",
   "Building permit of the home",
   "Plan of the works and their cost",
   "IBAN"
  ],
  "steps": [
   "Find your Eligibility Certificate. For empty homes it was issued until 30 September 2026.",
   "Ask an engineer to write down the works and the cost.",
   "Apply on the official page with Taxisnet.",
   "Wait for approval before you start the works."
  ],
  "tip": "No certificate? You can't make this round. Check the page again for the new call.",
  "remind": "Last day for empty homes",
  "src": "Veltiono, frequently asked questions about the programme"
 },
 "sitisi": {
  "title": "Free Meals for Students",
  "amount": "Free meals at the student canteen",
  "deadline": "Each university has its own date",
  "what": "You eat for free at the student canteen, with a card issued by your university.",
  "who": "From 1 January 2027 family income must be up to €45,000 if you are the only child, plus €5,000 for each other child. If you are single and over 25, only your own income counts, up to €25,000. If you study in the municipality where you live permanently, the limits are 10% lower.",
  "docs": [
   "Student ID card",
   "The family's tax assessment",
   "Family status certificate",
   "Unemployment card, if someone in the family is unemployed"
  ],
  "steps": [
   "Open your university's website and look for student meals (sitisi) or student welfare.",
   "Check the date and the documents it asks for.",
   "Apply online.",
   "Get the card and show it at the canteen."
  ],
  "tip": "If you or one of your parents gets unemployment benefit, income may not count. Ask the secretary's office.",
  "src": "Alfavita, new terms from 2027"
 },
 "oreina": {
  "title": "Mountain Areas Benefit",
  "amount": "€300 or €600",
  "amountNote": "once a year",
  "deadline": "Ended on 30 October 2026. It usually opens in September",
  "phases": [
   null
  ],
  "note": "Only if you live in a mountain or disadvantaged area",
  "what": "Money once a year for families with very low income who live permanently in mountain or remote places.",
  "who": "With a family income up to €3,000 you get €600, and up to €4,700 you get €300. You must have lived there for at least two years.",
  "docs": [
   "Taxisnet codes",
   "Latest tax return",
   "Certificate of permanent residence from the municipality",
   "IBAN"
  ],
  "steps": [
   "Ask your municipality whether your area is on the list.",
   "In September go to the official page with Taxisnet, or visit a KEP.",
   "Fill in your family's details.",
   "Submit before the deadline."
  ],
  "remind": "Check if applications are open",
  "src": "TaxRevenue, with OPEKA data"
 },
 "metakinisi": {
  "title": "Travel Card for People with Disabilities",
  "amount": "Free city buses and half-price KTEL tickets",
  "deadline": "Ended on 30 November 2026. In 2026 it opened in July",
  "phases": [
   null
  ],
  "what": "A card that lets you travel for less. You get 50% off KTEL intercity buses and, with a low income, free buses in your city.",
  "who": "For a disability of 67% or more, or for people who get a disability benefit from OPEKA. For the free buses, individual income must be up to €23,000.",
  "docs": [
   "KEPA decision or Disability Card",
   "ID card",
   "Tax assessment, for the free buses",
   "One photo, if they ask for it"
  ],
  "steps": [
   "Ask your local KEP when applications for 2027 open.",
   "Collect the documents.",
   "Go to the KEP, or send someone with an authorisation.",
   "Show the card every time you buy a ticket."
  ],
  "tip": "The 2026 cards are valid until 31 December 2026. Ask the KEP whether they will be extended.",
  "remind": "Ask the KEP if applications are open",
  "src": "Workenter, 2026 terms"
 },
 "spiti3": {
  "title": "My Home 3 (Spiti mou 3)",
  "amount": "Loan up to €230,000",
  "amountNote": "with half of it interest-free",
  "deadline": "Applications are expected in early January 2027",
  "phases": [
   null,
   "Until 31 October 2027, while funds last"
  ],
  "note": "For ages 25 to 55 with income from €10,000",
  "what": "A cheaper loan to buy your first home. It is not a benefit. You pay the money back to the bank.",
  "who": "For income up to €25,000 if you are single or up to €35,000 if you are married, plus €7,000 for each child. The home must cost up to €300,000 and be built by 2009. Families with three or more children, single parents and people with disabilities pay even less interest.",
  "docs": [
   "ID card",
   "Taxisnet codes",
   "Tax assessment",
   "E9 form with the property you own",
   "Anything else the bank asks for"
  ],
  "steps": [
   "Wait for the date to be announced on the banks' websites.",
   "Apply to only one participating bank.",
   "Wait for the bank's first approval.",
   "Find a home that meets the terms and give its documents to the bank."
  ],
  "tip": "The loan covers up to 90% of the value. You pay the other 10% and the buying costs yourself. Do not pay a deposit before you talk to the bank.",
  "remind": "Check if applications are open",
  "src": "To Vima, programme terms, 22/12/2026"
 },
 "kideia": {
  "title": "Funeral Costs from EFKA",
  "amount": "€883.92 for the former IKA",
  "amountNote": "the amount differs in other funds",
  "deadline": "Apply soon, as some funds have a deadline",
  "what": "EFKA pays back part of the funeral costs. The money goes to the person who paid for the funeral.",
  "who": "For anyone who paid for the funeral of a pensioner or insured person of EFKA. For the former OGA the amount is €800, and for pensioners of the former OAEE it is €762.",
  "docs": [
   "Taxisnet codes",
   "Death certificate",
   "Funeral home invoice in your name",
   "IBAN"
  ],
  "steps": [
   "Check that the death has been registered at the registry office.",
   "Ask for the invoice in the name of the person who paid.",
   "Press the blue button and log in with Taxisnet.",
   "Check the details, enter your IBAN and submit."
  ],
  "tip": "Since 6 October 2026 the invoice must carry an AADE MARK number. Ask the funeral home for it. For help call 1555.",
  "src": "myEpidoma, with e-EFKA data"
 },
 "epochiko": {
  "title": "Seasonal Workers' Aid (DYPA)",
  "amount": "€719–1,438",
  "amountNote": "once a year",
  "deadline": "Ended on 30 November 2026. It usually opens in September",
  "phases": [
   null
  ],
  "note": "Only for certain seasonal jobs",
  "what": "Money once a year for people whose work stops for some months.",
  "who": "For builders, tourism and restaurant workers, musicians, actors, forestry workers, machinery operators and a few more jobs. The insurance days of the previous year count. Tourism and restaurant workers needed at least 75.",
  "docs": [
   "Taxisnet codes",
   "Insurance days of the previous year",
   "Union certificate, for musicians and dancers",
   "IBAN"
  ],
  "steps": [
   "Check with EFKA how many insurance days you have and for which job.",
   "In September go to the DYPA website or gov.gr.",
   "Log in with Taxisnet and choose your job.",
   "If you find it hard, visit a KEP."
  ],
  "tip": "If you are entitled to regular unemployment benefit in the same period, you usually don't get this one too. Builders are the exception.",
  "remind": "Check if applications are open",
  "src": "Newmoney, 2026 terms"
 },
 "apolyto": {
  "title": "Absolute Disability Allowance",
  "amount": "€201.71 to €671.40 a month",
  "deadline": "Within 4 months of the KEPA decision",
  "note": "Only if care by another person is needed",
  "what": "Extra money on top of the pension, for a pensioner who needs another person beside them every day.",
  "who": "Mainly for people on a disability pension. With an old-age pension it is generally given only to blind people. With a widow's or widower's pension, only if the person who died was first insured before 1993.",
  "docs": [
   "Taxisnet codes",
   "KEPA decision stating that help from another person is needed",
   "Pension details",
   "IBAN"
  ],
  "steps": [
   "Apply for a KEPA assessment on the National Disability Portal.",
   "Wait for the decision and see whether it mentions help from another person.",
   "Apply to EFKA with Taxisnet, within 4 months.",
   "For help call 1555."
  ],
  "tip": "People insured before 1993 get 50% on top of the pension, up to €671.40. Those insured later get €201.71. If you apply within the 4 months, the money is backdated.",
  "src": "Ta Nea, 2026 amounts"
 },
 "aftoapascholoumenoi": {
  "title": "Unemployment Aid for the Self-Employed",
  "amount": "€565 a month",
  "amountNote": "for 3 to 9 months",
  "deadline": "After you close your business. Ask DYPA about the deadline",
  "note": "Only if you closed your business",
  "what": "Money every month for people who had their own business and closed it.",
  "who": "You need at least 3 years of insurance and paid unemployment contributions. Over the last two years together, your income must be up to €30,000 and the family's up to €40,000. You can't get it if you have started another job.",
  "docs": [
   "Taxisnet codes",
   "Certificate of closure from the tax office",
   "Insurance details from EFKA",
   "Tax assessments of the last two years",
   "IBAN"
  ],
  "steps": [
   "Close your business at the tax office and at EFKA.",
   "Get an unemployment card.",
   "Ask DYPA, on 1555, about the deadline and the documents.",
   "Apply to DYPA."
  ],
  "tip": "The more years of insurance you have, the more months you get paid. You get 9 months with 15 years or more.",
  "src": "Workenter, 2026 terms"
 },
 "anadochi": {
  "title": "Foster Care Allowance",
  "amount": "€525 or €750 a month",
  "amountNote": "for each child",
  "deadline": "All year round",
  "what": "Money every month for families who are raising a child at home as foster parents.",
  "who": "For foster parents when the placement is recorded in the National Register. You get €525 for each child, or €750 if the child has a condition that causes a disability.",
  "docs": [
   "Taxisnet codes",
   "Foster care decision or agreement",
   "Your AMKA and the child's AMKA",
   "Medical certificate, if the child has a disability",
   "IBAN"
  ],
  "steps": [
   "Ask the social worker whether the placement is in the National Register.",
   "Press the blue button and log in with Taxisnet.",
   "Fill in the application for foster care support.",
   "Make one application for each child."
  ],
  "tip": "The money is paid for as long as the foster care lasts. For children with a disability or in education it may continue after 18.",
  "src": "OPEKA, Foster Care Allowance"
 },
 "agrotiki": {
  "title": "Farmers' Fund Awards (Agrotiki Estia)",
  "amount": "€700 or €1,000",
  "amountNote": "one-off",
  "deadline": "Ended for 2026. In 2026 they opened on 15 June",
  "phases": [
   null
  ],
  "note": "Only for families insured as farmers",
  "what": "Money from OPEKA for farming families, for children who got into university and for large families.",
  "who": "For people insured with, or retired from, the former OGA. In 2026 it gave €1,000 to children who entered a public university through the national exams, €700 to families with three children and €1,000 to larger families. Income limits also apply.",
  "docs": [
   "Taxisnet codes",
   "The parent's and the child's AMKA",
   "University enrolment certificate, for the award",
   "Tax assessment",
   "IBAN"
  ],
  "steps": [
   "From June check the Agrotiki Estia page on the OPEKA website.",
   "Choose the programme that suits you.",
   "Apply online. Usually the parent applies.",
   "If there are too many applications, there is a draw. See the results on the same page."
  ],
  "tip": "Agrotiki Estia has other programmes too, such as holidays and trips. They are all on the same page.",
  "remind": "Check if applications are open",
  "src": "OPEKA, Agrotiki Estia"
 }
};

/* ------------------------------------------------------------------ */
/* 2. ΛΟΓΙΚΗ                                                           */
/* ------------------------------------------------------------------ */

const today = new Date().toLocaleDateString("sv-SE"); // π.χ. 2026-12-24, τοπική ώρα
const daysOld = Math.floor((Date.parse(today) - Date.parse(CHECKED_ON)) / 86400000);

// Βάζει τα κείμενα της γλώσσας στη θέση των ελληνικών. Η αναζήτηση ψάχνει σε όλες τις γλώσσες.
const localize = (b) => {
  const words = [b, b.en, b.sq, b.ru].filter(Boolean).map((x) => [x.title, x.what, x.who].join(" "));
  const out = { ...b, search: words.join(" ") };
  const own = b[LANG] || (LANG !== "el" && BENEFIT_EN[b.id]);
  if (!own) return out;
  const { phases, remind, src, ...texts } = own;
  return {
    ...out, ...texts,
    phases: b.phases && b.phases.map((p, i) => [p[0], p[1], (phases && phases[i]) || undefined]),
    remind: b.remind && [b.remind[0], remind], src: b.src && [src, b.src[1]],
  };
};

const BENEFITS = (LIVE ? LIVE.benefits : BENEFIT_DATA).map((raw) => {
  const b = localize(raw);
  if (!b.phases) return b;
  const phase = b.phases.find(([until]) => today <= until) || ["", "check", t("Έλεγξε την επίσημη σελίδα")];
  return { ...b, status: phase[1], deadline: phase[2] || b.deadline };
});

// Επιστρέφει false (δεν ταιριάζει), "yes" ή "near" (κοντά στο όριο εισοδήματος).
function matchBenefit(benefit, answers) {
  const { cap, all = [], ...lists } = benefit.rules;
  if (!all.every((x) => (answers.extra || []).includes(x))) return false;
  for (const key in lists) if (![].concat(answers[key]).some((v) => lists[key].includes(v))) return false;
  if (!cap) return "yes";
  const raw = cap[answers.family];
  if (!raw) return false;
  // Με παιδιά: είτε συνάρτηση, είτε (στο paroxes.js) τέσσερα ζευγάρια ορίων, για 1, 2, 3 και 4+ παιδιά.
  const limit = typeof raw === "function" ? raw(answers.kids) : Array.isArray(raw[0]) ? raw[answers.kids - 1] : raw;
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
  const sizes = [[t("Κανονικά γράμματα"), "text-base"], [t("Μεγάλα γράμματα"), "text-xl"], [t("Πολύ μεγάλα γράμματα"), "text-2xl"]];
  return (
    <header className="bg-yellow-300">
      <nav aria-label="Language / Γλώσσα" className="bg-stone-950">
        <ul className={`${WRAP} flex flex-wrap gap-x-5`}>
          {Object.entries(LANGUAGES).map(([code, name]) => (
            <li key={code}>
              <a
                href={(LANG === "el" ? "./" : "../") + (code === "el" ? "" : `${code}/`)} lang={code} hrefLang={code}
                aria-current={code === LANG ? "true" : undefined}
                className={`inline-flex min-h-11 items-center text-base font-semibold focus-visible:outline focus-visible:outline-4 focus-visible:outline-yellow-300 ${code === LANG ? "text-yellow-300" : "text-white underline"}`}
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={`${WRAP} flex flex-wrap items-center justify-between gap-x-3 py-3`}>
        <button type="button" onClick={goHome} className={`rounded-lg py-2 text-left text-xl font-extrabold text-stone-950 sm:text-2xl ${FOCUS}`}>
          {t("Τι δικαιούμαι;")}
        </button>
        <div className="flex shrink-0 items-center gap-1" role="group" aria-label={t("Μέγεθος γραμμάτων")}>
          {sizes.map(([label, cls], i) => (
            <button
              key={label} type="button" aria-label={label} title={label} aria-pressed={size === i} onClick={() => setSize(i)}
              className={`flex h-11 w-11 items-center justify-center rounded-lg font-bold ${cls} ${FOCUS} ${size === i ? "bg-stone-950 text-white" : "text-stone-950 hover:bg-yellow-400"}`}
            >
              {t("Α")}
            </button>
          ))}
        </div>
      </div>
      {(LANG === "sq" || LANG === "ru") && (
        <p className="bg-white"><span className={`${WRAP} block py-2 text-base text-stone-900`}>{t("NOTE")}</span></p>
      )}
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
        <p className="text-center text-lg font-bold text-white">{t("Εδώ δεν περιμένεις σε ουρά")}</p>
        <div className="mt-3 h-4 rounded-full bg-stone-950" />
      </div>

      <section aria-labelledby="question" className="relative mx-5 -mt-6 bg-white pb-6 shadow-xl sm:mx-8">
        <div className="flex items-end justify-between px-5 pb-3 pt-6 sm:px-7">
          <p className="text-lg font-semibold text-stone-700">
            {t("Βήμα")} <span className="mx-1 text-5xl font-extrabold leading-none text-stone-950">{step + 1}</span> {t("από")} {total}
          </p>
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className={`-mr-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-lg font-bold text-blue-800 hover:underline ${FOCUS}`}>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" /> {t("Πίσω")}
            </button>
          )}
        </div>
        <div className="px-5 sm:px-7">
          <div
            role="progressbar" aria-label={t("Πρόοδος ερωτηματολογίου")} aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1}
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
              {t("Δες τι δικαιούσαι")} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          {!q.multi && answers[q.id] && !editing && step < total - 1 && (
            <button type="button" onClick={() => setStep(step + 1)} className={`${PRIMARY} mt-4 w-full`}>
              {t("Επόμενο")} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function BenefitCard({ benefit, near, onOpen }) {
  const cat = CATEGORIES.find((c) => c.id === benefit.cat);
  const note = [benefit.note, near && t("Είσαι κοντά στο όριο εισοδήματος, έλεγξέ το")].filter(Boolean);
  return (
    <li className="flex flex-col rounded-2xl border-2 border-stone-300 bg-white">
      <div className="flex flex-1 flex-col items-start p-5">
        <StatusPill status={benefit.status} />
        <h3 className="mt-4 text-xl font-bold leading-snug text-stone-950">{benefit.title}</h3>
        <p className="mt-2 max-w-full text-3xl font-extrabold leading-tight text-blue-800">{benefit.amount}</p>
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
          <span><span className="font-bold">{t("Προθεσμία:")}</span> {benefit.deadline}</span>
        </p>
        <p className="mt-2 flex items-center gap-2 text-base text-stone-700">
          <cat.icon className="h-5 w-5 shrink-0" aria-hidden="true" /> {cat.label}
        </p>
        <button type="button" onClick={() => onOpen(benefit.id)} aria-label={t("Δες οδηγίες: {0}", benefit.title)} className={`${PRIMARY} mt-4 w-full`}>
          {t("Δες οδηγίες")} <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

// Οι επόμενες προθεσμίες, στην αρχική.
const dayLabel = (n) => (n === 0 ? t("Σήμερα") : n === 1 ? t("Αύριο") : t("Σε {0} ημέρες", n));
const longDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString(LOCALE[LANG] || "el-GR", { day: "numeric", month: "long" });

function Deadlines({ onOpen }) {
  const next = HELPER ? HELPER.deadlines(BENEFITS, today).slice(0, 3) : [];
  if (!next.length) return null;
  return (
    <section aria-labelledby="deadline-title" className={`${WRAP} pt-10`}>
      <h2 id="deadline-title" className="text-3xl font-extrabold leading-tight">{t("Τι λήγει τώρα")}</h2>
      <ul className="mt-4 divide-y-2 divide-stone-200 border-y-2 border-stone-200">
        {next.map(({ b, date, text }) => (
          <li key={b.id + date}>
            <button type="button" onClick={() => onOpen(b.id)} className={`grid w-full gap-x-6 gap-y-1 py-4 text-left hover:bg-stone-100 sm:grid-cols-3 ${FOCUS}`}>
              <span className="text-xl font-extrabold text-blue-800">{longDate(date)} <span className="block text-base font-semibold text-stone-800">{dayLabel(HELPER.days(today, date))}</span></span>
              <span className="sm:col-span-2"><span className="block text-xl font-bold underline">{b.title}</span><span className="block text-lg text-stone-800">{text}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <a href="prothesmies/" className={`${SECONDARY} mt-5`}><CalendarDays className="h-5 w-5" aria-hidden="true" /> {t("Δες όλες τις προθεσμίες")}</a>
    </section>
  );
}

// Στέλνει τα θέματα που ταίριαξαν ως απλό κείμενο. Ο σύνδεσμος δεν περιέχει απαντήσεις.
function SendList({ matches }) {
  const [msg, setMsg] = useState("");
  const url = window.location.origin + window.location.pathname;
  const now = matches.filter(({ b }) => b.status !== "closed");
  const closed = matches.filter(({ b }) => b.status === "closed");
  const text = [
    t("Ίσως δικαιούσαι ή σε αφορούν αυτά:"), "",
    ...now.map(({ b }) => `• ${b.title} (${b.deadline})`),
    ...(closed.length ? ["", t("Τώρα κλειστά:"), ...closed.map(({ b }) => `• ${b.title}`)] : []),
    "", t("Οδηγίες για το καθένα: {0}", url),
  ].join("\n");
  const preview = window.self !== window.top;
  const guard = (e) => {
    if (preview) { e.preventDefault(); setMsg(t("Η κοινοποίηση θα δουλέψει μόλις η σελίδα ανέβει στη δική της διεύθυνση.")); }
    else count("stelnei-lista");
    return preview;
  };
  const share = async (e) => {
    if (guard(e)) return;
    try { await navigator.share({ text }); } catch { /* το έκλεισε ο χρήστης */ }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setMsg(t("Αντιγράφηκε. Κάνε επικόλληση όπου θέλεις.")); }
    catch { setMsg(t("Δεν έγινε αντιγραφή. Άνοιξε το «Δες τι θα σταλεί» και αντέγραψέ το από εκεί.")); }
  };
  const personal = matches.some(({ b }) => (b.rules.extra || []).some((x) => x === "disability" || x === "baby"));
  return (
    <section aria-labelledby="send-title" className="mt-10 rounded-2xl bg-blue-100 p-5 sm:p-8">
      <h2 id="send-title" className="text-2xl font-extrabold leading-tight">{t("Στείλε τη λίστα")}</h2>
      <p className="mt-2 max-w-3xl text-lg">{t("Στείλε τη σε κάποιον δικό σου ή κράτησέ τη για σένα. Στέλνονται μόνο τα θέματα και οι προθεσμίες, όχι οι απαντήσεις σου.")}</p>
      {personal && <p className="mt-2 max-w-3xl text-lg font-bold">{t("Η λίστα μπορεί να δείχνει κάτι προσωπικό, όπως αναπηρία ή εγκυμοσύνη. Δες τη πρώτα.")}</p>}
      <details className="mt-3">
        <summary className={`inline-block min-h-11 cursor-pointer py-2 text-lg font-bold text-blue-900 underline ${FOCUS}`}>{t("Δες τι θα σταλεί")}</summary>
        <p className="mt-2 max-w-3xl select-text whitespace-pre-line rounded-xl bg-white p-4 text-lg" style={{ overflowWrap: "anywhere" }}>{text}</p>
      </details>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={`viber://forward?text=${encodeURIComponent(text)}`} onClick={guard} className={PRIMARY}><MessageCircle className="h-5 w-5" aria-hidden="true" /> Viber</a>
        <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" onClick={guard} className={PRIMARY}><MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp</a>
        {typeof navigator.share === "function" && <button type="button" onClick={share} className={SECONDARY}><Send className="h-5 w-5" aria-hidden="true" /> {t("Αποστολή")}</button>}
        <button type="button" onClick={copy} className={SECONDARY}><Copy className="h-5 w-5" aria-hidden="true" /> {t("Αντιγραφή λίστας")}</button>
      </div>
      <p role="status" className="mt-3 text-lg font-semibold" style={{ overflowWrap: "anywhere" }}>{msg}</p>
    </section>
  );
}

// Διαβάζει τις οδηγίες φωναχτά με τη φωνή της συσκευής.
function ReadAloud({ benefit: b }) {
  const [state, setState] = useState("idle");
  useEffect(() => () => { if (HELPER) HELPER.stop(); }, []);
  if (!HELPER || !HELPER.canRead) return null;
  const on = state === "on";
  const press = () => {
    if (on) { HELPER.stop(); return setState("idle"); }
    setState("on");
    count("akouei");
    const line = (title, items) => [title + ".", ...items.map((x) => `${x}.`)];
    HELPER.read([
      `${b.title}.`, `${b.amount}.`, `${t("Προθεσμία:")} ${b.deadline}.`, b.what, b.who,
      ...line(t("Τι θα χρειαστείς"), b.docs), ...line(t("Βήμα βήμα"), b.steps), b.tip && `${t("Καλό να ξέρεις:")} ${b.tip}`,
    ], LANG, (end) => setState(end === "novoice" ? "novoice" : "idle"));
  };
  return (
    <div className="mt-4">
      <button type="button" onClick={press} className={SECONDARY}>
        {on ? <Square className="h-5 w-5" aria-hidden="true" /> : <Volume2 className="h-5 w-5" aria-hidden="true" />} {on ? t("Σταμάτα") : t("Διάβασέ το μου")}
      </button>
      <p role="status" className="mt-2 text-lg font-semibold empty:hidden">{state === "novoice" ? t("Η συσκευή σου δεν έχει φωνή για αυτή τη γλώσσα.") : ""}</p>
    </div>
  );
}

const GRID = "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3";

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
            {t("{0} παροχές ταιριάζουν σε σένα", matches.length)}
          </h1>
          <p className="mt-3 max-w-2xl text-xl text-stone-900">
            {open === 1 ? t("Για 1 από αυτές μπορείς") : t("Για {0} από αυτές μπορείς", open)} {t("να κάνεις αίτηση τώρα. Ξεκίνα από τις πρώτες κάρτες.")}
          </p>
          <h2 className="mt-6 text-lg font-bold text-stone-950">{t("Οι απαντήσεις σου. Πάτησε για αλλαγή:")}</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {questionsFor(answers).map((q, i) => (
              <button
                key={q.id} type="button" onClick={() => onEdit(i)}
                aria-label={t("Αλλαγή: {0}, {1}", q.short, answerLabel(q, answers))}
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
          {t("Το αποτέλεσμα είναι μια πρώτη εκτίμηση. Για κάθε παροχή ελέγχονται και άλλα στοιχεία, όπως τα ακίνητα που έχεις και τα χρόνια που ζεις στην Ελλάδα. Την τελική απάντηση τη δίνει πάντα η υπηρεσία.")}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onReset} className={SECONDARY}><RotateCcw className="h-5 w-5" aria-hidden="true" /> {t("Ξεκίνα από την αρχή")}</button>
          <button type="button" onClick={onBrowse} className={SECONDARY}><Search className="h-5 w-5" aria-hidden="true" /> {t("Δες όλες τις παροχές")}</button>
        </div>
        {matches.length > 0 && <SendList matches={matches} />}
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
      if (onlyOpen && !["open", "pay"].includes(b.status)) return false;
      const text = plain([b.search, CATEGORIES.find((c) => c.id === b.cat).label].join(" "));
      return words.every((w) => text.includes(w));
    }).sort(byStatus);
  }, [query, cat, onlyOpen]);

  const chip = (on) =>
    `inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-4 py-2 text-lg font-semibold ${FOCUS} ${on ? "border-stone-950 bg-stone-950 text-white" : "border-stone-400 bg-white text-stone-950 hover:border-stone-950"}`;

  return (
    <section id="ola" aria-labelledby="ola-title" className={`${WRAP} py-12`}>
      <h2 id="ola-title" tabIndex={-1} className="text-3xl font-extrabold text-stone-950 outline-none sm:text-4xl">{t("Ξέρεις τι ψάχνεις;")}</h2>
      <p className="mt-2 text-lg text-stone-800">{t("Βρες το απευθείας, χωρίς ερωτήσεις.")}</p>

      <div className="relative mt-5 max-w-2xl">
        <label htmlFor="search" className="sr-only">{t("Αναζήτηση παροχής")}</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-stone-700" aria-hidden="true" />
        <input
          id="search" type="text" inputMode="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder={t("Π.χ. ενοίκιο, ρεύμα, παιδί")}
          className={`h-14 w-full rounded-xl border-2 border-stone-700 bg-white pl-14 pr-14 text-lg text-stone-950 placeholder:text-stone-600 ${FOCUS}`}
        />
        {query && (
          <button type="button" aria-label={t("Καθαρισμός αναζήτησης")} onClick={() => setQuery("")} className={`absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-lg hover:bg-stone-100 ${FOCUS}`}>
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t("Φίλτρα κατηγορίας")}>
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={chip(cat === "all")}>{t("Όλα")}</button>
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={chip(cat === c.id)}>
            <c.icon className="h-5 w-5" aria-hidden="true" /> {c.label}
          </button>
        ))}
      </div>

      <div className="mb-5 mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p role="status" className="text-lg font-bold text-stone-950">{list.length === 1 ? t("1 παροχή") : t("{0} παροχές", list.length)}</p>
        <label htmlFor="only-open" className="flex min-h-11 cursor-pointer items-center gap-3 text-lg text-stone-950">
          <input id="only-open" type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} className={`h-6 w-6 accent-blue-700 ${FOCUS}`} />
          {t("Μόνο όσες είναι ανοιχτές τώρα")}
        </label>
      </div>

      {list.length ? (
        <ul className={GRID}>{list.map((b) => <BenefitCard key={b.id} benefit={b} onOpen={onOpen} />)}</ul>
      ) : (
        <div className="rounded-2xl bg-stone-100 p-6">
          <p className="text-xl font-bold text-stone-950">{t("Δεν βρήκαμε κάτι με αυτά τα φίλτρα.")}</p>
          <p className="mt-1 text-lg text-stone-800">{t("Δοκίμασε μια πιο απλή λέξη ή δες όλες τις παροχές.")}</p>
          <button type="button" onClick={() => { setQuery(""); setCat("all"); setOnlyOpen(false); }} className={`${SECONDARY} mt-4`}>{t("Καθαρισμός φίλτρων")}</button>
        </div>
      )}
      <p className="mt-5 text-base text-stone-700">{t("Τα στοιχεία ελέγχθηκαν στις")} {DATA_DATE}.</p>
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
        <button type="button" aria-label={t("Κλείσιμο οδηγιών")} onClick={() => dialog.current.close()} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-stone-950 text-white hover:bg-stone-800 ${FOCUS}`}>
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="grid gap-8 px-5 py-6 sm:px-8">
        <div>
          <StatusPill status={benefit.status} />
          <p className="mt-3 text-4xl font-extrabold leading-tight text-blue-800">{benefit.amount}</p>
          {benefit.amountNote && <p className="mt-1 text-lg text-stone-800">{benefit.amountNote}</p>}
          <p className="mt-2 text-lg"><span className="font-bold">{t("Προθεσμία:")}</span> {benefit.deadline}</p>
          <ReadAloud benefit={benefit} />
        </div>

        <section>
          <h3 className={H3}>{t("Τι είναι με απλά λόγια")}</h3>
          <p className="mt-2 text-xl leading-relaxed">{benefit.what}</p>
        </section>

        <section>
          <h3 className={H3}>{t("Για ποιον είναι")}</h3>
          <p className="mt-2 text-lg leading-relaxed">{benefit.who}</p>
        </section>

        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className={H3}>{t("Τι θα χρειαστείς")}</h3>
            <p role="status" className="text-lg font-semibold">{done === benefit.docs.length ? t("Τα έχεις όλα") : t("{0} από {1} έτοιμα", done, benefit.docs.length)}</p>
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
          <h3 className={H3}>{t("Βήμα βήμα")}</h3>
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
            <Info className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /> <span><b>{t("Καλό να ξέρεις:")}</b> {benefit.tip}</span>
          </p>
        )}
        {benefit.slug && (
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-lg font-bold text-blue-800">
            <a href={`${benefit.slug}/`} className={`inline-flex min-h-11 items-center gap-2 underline ${FOCUS}`}><Printer className="h-5 w-5" aria-hidden="true" /> {t("Εκτύπωση")}{benefit.remind && benefit.remind[0] > today ? t(" και υπενθύμιση") : ""}</a>
            {SITE.email && (
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(t("Λάθος στο: {0}", benefit.title))}`} className={`inline-flex min-h-11 items-center gap-2 underline ${FOCUS}`}><Flag className="h-5 w-5" aria-hidden="true" /> {t("Βρήκες λάθος;")}</a>
            )}
          </div>
        )}
        {benefit.src && (
          <p className="text-base text-stone-700">
            {t("Έλεγχος στοιχείων στις")} {DATA_DATE}{t(". Πηγή:")}{" "}
            <a href={benefit.src[1]} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-800 underline">{benefit.src[0]}</a>
          </p>
        )}
      </div>

      <div className="sticky bottom-0 border-t-2 border-stone-300 bg-white px-5 py-4 sm:px-8">
        <a href={benefit.url} target="_blank" rel="noopener noreferrer" onClick={() => count(`episimi-${benefit.id}`)} className={`${PRIMARY} w-full text-center`}>
          <span>{benefit.status === "open" && !benefit.infoOnly ? t("Μετάβαση στην επίσημη αίτηση") : t("Μετάβαση στην επίσημη σελίδα")} ({host.endsWith("gov.gr") ? "gov.gr" : host})</span>
          <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </dialog>
  );
}

function Share() {
  const [msg, setMsg] = useState("");
  const url = window.location.origin + window.location.pathname;
  const text = encodeURIComponent(t("Δες ποια επιδόματα μπορεί να δικαιούσαι, με λίγες απλές ερωτήσεις: {0}", url));
  // Μέσα σε προεπισκόπηση η διεύθυνση δεν είναι η πραγματική, οπότε δεν τη μοιράζουμε.
  const preview = window.self !== window.top;
  const guard = (e) => {
    if (!preview) return;
    e.preventDefault();
    setMsg(t("Η κοινοποίηση θα δουλέψει μόλις η σελίδα ανέβει στη δική της διεύθυνση."));
  };
  const copy = async (e) => {
    if (preview) return guard(e);
    try { await navigator.clipboard.writeText(url); setMsg(t("Αντιγράφηκε. Κάνε επικόλληση όπου θέλεις.")); }
    catch { setMsg(t("Αντέγραψε τη διεύθυνση: {0}", url)); }
  };
  return (
    <section aria-labelledby="share-title" className="bg-yellow-300">
      <div className={`${WRAP} grid items-center gap-6 py-10 lg:grid-cols-2`}>
        <div>
          <h2 id="share-title" className="text-3xl font-extrabold leading-tight">{t("Ξέρεις κάποιον που του χρειάζεται;")}</h2>
          <p className="mt-2 text-lg">{t("Στείλε του τη σελίδα. Οι δικές σου απαντήσεις δεν στέλνονται.")}</p>
        </div>
        <div>
          <div className="flex flex-wrap gap-3">
            <a href={`viber://forward?text=${text}`} onClick={guard} className={SECONDARY}><MessageCircle className="h-5 w-5" aria-hidden="true" /> Viber</a>
            <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer" onClick={guard} className={SECONDARY}><MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp</a>
            <button type="button" onClick={copy} className={SECONDARY}><Copy className="h-5 w-5" aria-hidden="true" /> {t("Αντιγραφή")}</button>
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
          <h2 id="help-title" className="text-3xl font-extrabold leading-tight sm:text-4xl">{t("Δυσκολεύεσαι με τον υπολογιστή;")}</h2>
          <p className="mt-2 text-lg">{t("Μπορείς να βρεις άνθρωπο να σε βοηθήσει, δωρεάν.")}</p>
        </div>
        <ul className="grid gap-4 text-lg">
          <li className="flex gap-3"><House className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span><b>{t("Κέντρο Κοινότητας του δήμου σου:")}</b> {t("κάνουν μαζί σου αιτήσεις για επιδόματα.")}</span></li>
          <li className="flex gap-3"><FileText className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span><b>{t("ΚΕΠ:")}</b> {t("για έγγραφα, βεβαιώσεις και εξουσιοδοτήσεις.")}</span></li>
          <li className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span><b>{t("Τηλέφωνο")} <a href="tel:1555" className="underline">1555</a>:</b> {t("για ερωτήσεις προς ΕΦΚΑ, ΔΥΠΑ και ΟΠΕΚΑ, χωρίς χρέωση.")}</span></li>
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
        <h1 ref={heading} tabIndex={-1} className="text-4xl font-extrabold leading-tight outline-none">{t("Απόρρητο και όροι χρήσης")}</h1>
        <p className={P}>{t("Τελευταία ενημέρωση:")} {DATA_DATE}</p>

        <h2 className={H}>{t("Ποιοι είμαστε")}</h2>
        <p className={P}>
          {t("Το «Τι δικαιούμαι;» είναι ιδιωτική, ανεξάρτητη σελίδα ενημέρωσης. Δεν ανήκει στο Δημόσιο, στο gov.gr, στον ΟΠΕΚΑ, στη ΔΥΠΑ ή στην ΑΑΔΕ και δεν συνεργάζεται με αυτούς.")}
        </p>
        <p className={P}>
          {SITE.owner && SITE.email
            ? <>{t("Υπεύθυνος:")} {SITE.owner}{t(". Επικοινωνία:")} <a className="font-bold text-blue-800 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></>
            : t("Τα στοιχεία του υπευθύνου θα συμπληρωθούν πριν ανοίξει η σελίδα στο κοινό.")}
        </p>

        <h2 className={H}>{t("Ποια στοιχεία σου κρατάμε")}</h2>
        <p className={P}>
          {t("Η εφαρμογή δεν κρατά κανένα. Δεν ζητάμε όνομα, ΑΦΜ, ΑΜΚΑ, email ή τηλέφωνο. Οι απαντήσεις σου, μαζί με όσα λες για εγκυμοσύνη ή αναπηρία, και όσα τσεκάρεις μένουν μόνο στη δική σου συσκευή, για να μη χαθούν αν ανανεώσεις τη σελίδα. Σβήνουν όταν κλείσεις την καρτέλα και δεν στέλνονται σε εμάς.")}
        </p>
        <p className={P}>
          {t("Αν μας στείλεις email, βλέπουμε τη διεύθυνσή σου και όσα γράφεις. Τα χρησιμοποιούμε μόνο για να σου απαντήσουμε ή να διορθώσουμε το λάθος, και τα σβήνουμε μόλις τελειώσουμε. Μη μας στέλνεις ΑΦΜ, ΑΜΚΑ, κωδικούς ή ιατρικά έγγραφα.")}
        </p>
        <p className={P}>
          {SITE.metrisi ? t("Αυτή η σελίδα δεν βάζει cookies ή διαφημίσεις. Μετράμε πόσοι την ανοίγουν, ποια θέματα διαβάζουν και ποια κουμπιά πατούν, με την υπηρεσία GoatCounter. Η υπηρεσία βλέπει τεχνικά στοιχεία, όπως τον τύπο της συσκευής, τη χώρα και από ποια σελίδα ήρθες, και δηλώνει ότι δεν αποθηκεύει μόνιμα προσωπικά στοιχεία. Οι απαντήσεις σου δεν στέλνονται ποτέ εκεί. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.") : t("Αυτή η σελίδα δεν βάζει cookies, διαφημίσεις ή εργαλεία που σε παρακολουθούν. Το υπόλοιπο solvito.gr έχει δική του πολιτική. Η εταιρεία που φιλοξενεί τη σελίδα μπορεί να καταγράφει για λίγο τεχνικά στοιχεία, όπως τη διεύθυνση IP, για λόγους ασφάλειας.")}
        </p>
        <p className={P}>
          {t("Αν πατήσεις «Διάβασέ το μου», το κείμενο των οδηγιών το διαβάζει η φωνή της συσκευής ή του browser σου. Αν στείλεις τη λίστα σου, τη βλέπει όποιος τη λάβει και η εφαρμογή που διάλεξες.")}
        </p>
        <p className={P}>
          {t("Αν πιστεύεις ότι παραβιάζονται τα προσωπικά σου δεδομένα, μπορείς να απευθυνθείς στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα, στο")} <a className="font-bold text-blue-800 underline" href="https://www.dpa.gr" target="_blank" rel="noopener noreferrer">dpa.gr</a>.
        </p>

        <h2 className={H}>{t("Τι σημαίνει το αποτέλεσμα")}</h2>
        <p className={P}>
          {t("Το αποτέλεσμα είναι μια πρώτη εκτίμηση από λίγες απαντήσεις. Δεν είναι απόφαση, εγγύηση ή νομική και φορολογική συμβουλή. Κάθε παροχή έχει και άλλους όρους, όπως η περιουσία ή τα χρόνια που ζεις στην Ελλάδα. Την απάντηση τη δίνει μόνο η αρμόδια υπηρεσία.")}
        </p>

        <h2 className={H}>{t("Πόσο φρέσκα είναι τα στοιχεία")}</h2>
        <p className={P}>
          {t("Τα ελέγξαμε στις")} {DATA_DATE}{t(". Ποσά, όρια και ημερομηνίες αλλάζουν, γι' αυτό επιβεβαίωσέ τα στην επίσημη σελίδα πριν κάνεις αίτηση. Στις οδηγίες κάθε παροχής γράφουμε από πού πήραμε τα στοιχεία.")}
        </p>

        <h2 className={H}>{t("Σύνδεσμοι σε άλλες σελίδες")}</h2>
        <p className={P}>
          {t("Οι σύνδεσμοι οδηγούν σε σελίδες που δεν ελέγχουμε και έχουν δικούς τους όρους. Βάλε τους κωδικούς Taxisnet μόνο σε επίσημη σελίδα του Δημοσίου. Εμείς δεν θα σου τους ζητήσουμε ποτέ.")}
        </p>

        <button type="button" onClick={onBack} className={`${PRIMARY} mt-8`}><ArrowLeft className="h-5 w-5" aria-hidden="true" /> {t("Πίσω στην εφαρμογή")}</button>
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
  const open = (id) => { setOpenId(id); count(`thema-${id}`); };

  return (
    <div className="min-h-screen bg-white text-stone-950" style={{ overflowWrap: "break-word", fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" }}>
      <Header size={size} setSize={setSize} goHome={goHome} />

      {daysOld > 45 && (
        <p className="bg-stone-950 px-4 py-3 text-center text-lg font-semibold text-white">
          {t("Τα στοιχεία ελέγχθηκαν τελευταία φορά στις")} {DATA_DATE}{t(". Επιβεβαίωσέ τα στην επίσημη σελίδα.")}
        </p>
      )}

      {view === "legal" ? (
        <Legal onBack={() => { setView(isComplete(answers) && !editing ? "results" : "home"); window.scrollTo(0, 0); }} />
      ) : view === "results" ? (
        <Results answers={answers} onOpen={open} onEdit={edit} onReset={reset} onBrowse={browse} />
      ) : (
        <main>
          <div className="bg-yellow-300">
            <div className={`${WRAP} grid items-center gap-8 pb-12 pt-4 lg:grid-cols-2 lg:pt-8`}>
              <div>
                <h1 className="text-4xl font-extrabold leading-tight text-stone-950 sm:text-5xl">
                  {t("Βρες ποια επιδόματα δικαιούσαι")}
                </h1>
                <p className="mt-3 max-w-lg text-xl leading-relaxed text-stone-900">
                  {t("Απάντησε σε λίγες απλές ερωτήσεις και δες τι σου ταιριάζει και πώς να το ζητήσεις.")}
                </p>
                <p className="mt-4 flex max-w-lg gap-3 text-lg font-semibold text-stone-950">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                  {t("Δεν ζητάμε όνομα ή ΑΦΜ.")}
                </p>
                <div className="mt-5 hidden lg:block">
                  <button type="button" onClick={browse} className={SECONDARY}>
                    <Search className="h-5 w-5" aria-hidden="true" /> {t("Αναζήτηση χωρίς ερωτήσεις")}
                  </button>
                </div>
              </div>
              <Quiz answers={answers} step={step} setStep={setStep} onAnswer={onAnswer} onToggle={onToggle} onDone={() => advance(answers, true)} editing={editing} />
            </div>
          </div>
          <Deadlines onOpen={open} />
          <Catalogue onOpen={open} />
        </main>
      )}

      {view !== "legal" && <Share />}
      <Help />

      <footer className="bg-stone-950 text-white">
        <div className={`${WRAP} grid gap-4 py-10 text-lg lg:grid-cols-2`}>
          <p>
            {t("Το «Τι δικαιούμαι;» είναι ανεξάρτητη σελίδα και δεν ανήκει στο Δημόσιο. Τα στοιχεία ελέγχθηκαν στις")} {DATA_DATE} {t("και μπορεί να αλλάξουν. Πριν κάνεις αίτηση, δες την επίσημη σελίδα.")}
          </p>
          <div>
            <p>{t("Οι απαντήσεις σου μένουν μόνο στη συσκευή σου και σβήνουν όταν κλείσεις την καρτέλα.")}</p>
            <button type="button" onClick={() => setView("legal")} className="mt-2 min-h-11 rounded-lg text-left font-bold text-yellow-300 underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-yellow-300">
              {t("Απόρρητο και όροι χρήσης")}
            </button>
          </div>
          <nav aria-labelledby="all-title" className="border-t border-stone-700 pt-4 lg:col-span-2">
            <h2 id="all-title" className="font-bold">{t("Όλες οι παροχές")}</h2>
            <ul className="mt-2 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.filter((b) => b.slug).map((b) => (
                <li key={b.id}><a href={`${b.slug}/`} className="inline-flex min-h-11 items-center text-base text-stone-100 underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-yellow-300">{b.title}</a></li>
              ))}
              <li><a href="prothesmies/" className="inline-flex min-h-11 items-center text-base font-bold text-yellow-300 underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-yellow-300">{t("Τι λήγει τώρα")}</a></li>
              <li><a href="pos-elegchoume/" className="inline-flex min-h-11 items-center text-base font-bold text-yellow-300 underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-yellow-300">{t("Πώς ελέγχουμε τα στοιχεία")}</a></li>
            </ul>
          </nav>
          <p className="border-t border-stone-700 pt-4 text-base text-stone-300 lg:col-span-2">
            {t("Δημιουργία:")}{" "}
            <a href="https://solvito.gr/" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-white underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-yellow-300">SOLVITO</a>
          </p>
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

// Για το εργαλείο που φτιάχνει το paroxes.js.
export { BENEFIT_DATA, BENEFIT_EN };
