// Όλα τα στοιχεία των παροχών. Για διόρθωση αντικαθιστάς μόνο αυτό το αρχείο.
window.PAROXES = {
 "dateText": "24 Δεκεμβρίου 2026",
 "checkedOn": "2026-12-24",
 "changes": [
  [
   "2026-12-24",
   "Επίδομα Γέννησης: 4.500 € για το τέταρτο παιδί και 1.000 € παραπάνω για κάθε επόμενο, με τον νόμο 5355/2026.",
   "Birth Benefit: €4,500 for the fourth child and €1,000 more for each one after that, under Law 5355/2026.",
   "Ndihma e Lindjes: 4.500 € për fëmijën e katërt dhe 1.000 € më shumë për çdo fëmijë tjetër, me ligjin 5355/2026.",
   "Пособие при рождении: 4 500 € за четвёртого ребёнка и на 1 000 € больше за каждого следующего, по закону 5355/2026."
  ],
  [
   "2026-12-24",
   "Σύνταξη Ανασφάλιστων και Αναπηρικά Επιδόματα: προσθέσαμε όρους για τα χρόνια διαμονής, την εργασία και τη σύνταξη, από τον ΟΠΕΚΑ.",
   "Pension for Uninsured Elderly People and Disability Benefits: we added conditions on years of residence, work and pension, from OPEKA.",
   "Pensioni për të Moshuarit e Pasiguruar dhe Ndihmat për Aftësi të Kufizuar: shtuam kushtet për vitet e qëndrimit, punën dhe pensionin, nga OPEKA.",
   "Пенсия для пожилых без стажа и пособия по инвалидности: добавлены условия о сроке проживания, работе и пенсии, по данным OPEKA."
  ],
  [
   "2026-12-24",
   "Προσθέσαμε έξι παροχές: μητρότητα (δύο κατηγορίες), voucher παιδικού σταθμού, μακροχρόνια άνεργοι, αναπηρικά και σύνταξη ανασφάλιστων.",
   "We added six benefits: maternity (two types), nursery voucher, long-term unemployment, disability and the pension for uninsured elderly people.",
   "Shtuam gjashtë ndihma: lehonia (dy lloje), voucher për çerdhe, të papunët afatgjatë, aftësia e kufizuar dhe pensioni për të moshuarit e pasiguruar.",
   "Добавлены шесть выплат: материнство (два вида), ваучер на детский сад, длительная безработица, инвалидность и пенсия для пожилых без стажа."
  ]
 ],
 "benefits": [
  {
   "id": "stegasi",
   "slug": "epidoma-enoikiou",
   "cat": "housing",
   "title": "Επίδομα Ενοικίου",
   "amount": "70–210 € τον μήνα",
   "status": "open",
   "deadline": "Όλο τον χρόνο",
   "what": "Χρήματα κάθε μήνα για να πληρώνεις πιο εύκολα το ενοίκιο του σπιτιού σου. Όσο περισσότερα άτομα μένετε μαζί, τόσο μεγαλύτερο είναι το ποσό.",
   "who": "Για όσους νοικιάζουν το σπίτι όπου μένουν και έχουν εισόδημα έως 7.000 € (ένα άτομο), και 3.500 € παραπάνω για κάθε ακόμη μέλος. Πρέπει να ζεις μόνιμα στην Ελλάδα τα τελευταία 5 χρόνια, ή 12 αν είσαι από χώρα εκτός Ευρωπαϊκής Ένωσης.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Ηλεκτρονικό μισθωτήριο που ισχύει",
    "Τελευταία φορολογική δήλωση",
    "Αριθμός λογαριασμού (IBAN) στο όνομά σου",
    "Βεβαίωση φοίτησης, αν έχεις παιδιά στο σχολείο"
   ],
   "steps": [
    "Πάτησε το μπλε κουμπί για να ανοίξει η σελίδα στο gov.gr.",
    "Συνδέσου με τους κωδικούς Taxisnet.",
    "Έλεγξε ότι τα άτομα του σπιτιού και το μισθωτήριο είναι σωστά.",
    "Γράψε το IBAN σου και πάτησε υποβολή. Η έγκριση ισχύει 6 μήνες και μετά κάνεις νέα αίτηση."
   ],
   "tip": "Αν δυσκολεύεσαι με τον υπολογιστή, κάνουν την αίτηση μαζί σου στο Κέντρο Κοινότητας του δήμου σου.",
   "url": "https://www.gov.gr/el/services/1002207/epidoma-stegases",
   "src": [
    "Μίτος, Εθνικό Μητρώο Διαδικασιών",
    "https://mitos.gov.gr/index.php/ΔΔ:Επίδομα_Στέγασης"
   ],
   "rules": {
    "home": [
     "rent"
    ],
    "cap": {
     "single": [
      7000,
      7000
     ],
     "married": [
      10500,
      10500
     ],
     "kids": [
      [
       14000,
       14000
      ],
      [
       17500,
       17500
      ],
      [
       21000,
       21000
      ],
      [
       21000,
       21000
      ]
     ]
    }
   },
   "en": {
    "title": "Rent Benefit",
    "amount": "€70–210 a month",
    "deadline": "All year round",
    "what": "Money every month to help you pay the rent for your home. The more people live with you, the higher the amount.",
    "who": "For people who rent the home they live in and earn up to €7,000 a year (one person), plus €3,500 for each additional member. You must have lived permanently in Greece for the last 5 years, or 12 if you are from a country outside the European Union.",
    "docs": [
     "Taxisnet codes",
     "Valid electronic lease",
     "Latest tax return",
     "IBAN bank account number in your name",
     "School attendance certificate, if you have children at school"
    ],
    "steps": [
     "Press the blue button to open the page on gov.gr.",
     "Log in with your Taxisnet codes.",
     "Check that the people in your home and the lease are correct.",
     "Enter your IBAN and submit. Approval lasts 6 months, then you apply again."
    ],
    "tip": "If computers are difficult for you, the Community Centre of your municipality will apply with you.",
    "src": "Mitos, National Registry of Procedures"
   },
   "sq": {
    "title": "Ndihma për Qiranë",
    "amount": "70–210 € në muaj",
    "deadline": "Gjatë gjithë vitit",
    "what": "Para çdo muaj që t'ju ndihmojnë të paguani qiranë e shtëpisë. Sa më shumë persona jetoni bashkë, aq më e madhe është shuma.",
    "who": "Për ata që marrin me qira shtëpinë ku banojnë dhe kanë të ardhura deri 7.000 € në vit (një person), plus 3.500 € për çdo anëtar tjetër. Duhet të keni banim të përhershëm në Greqi për 5 vitet e fundit, ose 12 vite nëse jeni nga një vend jashtë Bashkimit Evropian, si Shqipëria.",
    "docs": [
     "Kodet Taxisnet",
     "Kontratë elektronike qiraje në fuqi",
     "Deklarata e fundit tatimore",
     "Numri i llogarisë bankare (IBAN) në emrin tuaj",
     "Vërtetim shkolle, nëse keni fëmijë në shkollë"
    ],
    "steps": [
     "Shtypni butonin blu për të hapur faqen në gov.gr.",
     "Hyni me kodet Taxisnet.",
     "Kontrolloni që personat e shtëpisë dhe kontrata të jenë të sakta.",
     "Shkruani IBAN-in dhe dërgoni aplikimin. Miratimi vlen 6 muaj, pastaj aplikoni përsëri."
    ],
    "tip": "Nëse e keni të vështirë me kompjuterin, në Qendrën e Komunitetit të bashkisë e bëjnë aplikimin bashkë me ju.",
    "src": "Mitos, Regjistri Kombëtar i Procedurave"
   },
   "ru": {
    "title": "Пособие на аренду жилья",
    "amount": "70–210 € в месяц",
    "deadline": "Круглый год",
    "what": "Деньги каждый месяц, чтобы легче было платить за съёмное жильё. Чем больше людей живёт вместе, тем больше сумма.",
    "who": "Для тех, кто снимает жильё, где живёт, и имеет доход до 7 000 € в год (один человек) плюс 3 500 € на каждого следующего члена семьи. Нужно постоянно жить в Греции последние 5 лет или 12 лет, если вы из страны за пределами Европейского союза.",
    "docs": [
     "Коды Taxisnet",
     "Действующий электронный договор аренды",
     "Последняя налоговая декларация",
     "Номер банковского счёта (IBAN) на ваше имя",
     "Справка из школы, если у вас есть дети-школьники"
    ],
    "steps": [
     "Нажмите синюю кнопку, чтобы открыть страницу на gov.gr.",
     "Войдите с кодами Taxisnet.",
     "Проверьте, правильно ли указаны жильцы и договор аренды.",
     "Введите IBAN и отправьте заявление. Одобрение действует 6 месяцев, потом нужно подать снова."
    ],
    "tip": "Если вам трудно с компьютером, в Общественном центре вашего муниципалитета подадут заявление вместе с вами.",
    "src": "Mitos, Национальный реестр процедур"
   }
  },
  {
   "id": "epistrofi",
   "slug": "epistrofi-enoikiou",
   "cat": "housing",
   "title": "Επιστροφή Ενοικίου",
   "amount": "Έως 800 €",
   "amountNote": "+50 € για κάθε παιδί",
   "status": "auto",
   "deadline": "Κάθε Νοέμβριο",
   "what": "Το κράτος σου επιστρέφει ένα ενοίκιο τον χρόνο. Μπαίνει μόνο του στον λογαριασμό σου, αρκεί να έχεις δηλώσει το ενοίκιο στην εφορία.",
   "who": "Για ενοικιαστές με οικογενειακό εισόδημα έως 25.000 € (άγαμοι) ή 35.000 € (έγγαμοι), και 5.000 € παραπάνω για κάθε παιδί.",
   "docs": [
    "Φορολογική δήλωση με συμπληρωμένο το ενοίκιο που πληρώνεις",
    "Ηλεκτρονικό μισθωτήριο",
    "IBAN δηλωμένο στο myAADE",
    "Αποδείξεις ότι πληρώνεις το ενοίκιο μέσω τράπεζας"
   ],
   "steps": [
    "Όταν κάνεις τη φορολογική σου δήλωση, γράψε πόσο ενοίκιο πλήρωσες και τα στοιχεία του σπιτιού.",
    "Μπες στο myAADE και έλεγξε ότι το IBAN σου είναι σωστό.",
    "Πλήρωνε το ενοίκιο μέσω τράπεζας και όχι με μετρητά.",
    "Τον Νοέμβριο δες αν μπήκαν τα χρήματα."
   ],
   "tip": "Αν ξέχασες να δηλώσεις το ενοίκιο, μπορείς να διορθώσεις τη δήλωση. Ρώτα τον λογιστή σου ή την εφορία.",
   "url": "https://myaade.gov.gr",
   "src": [
    "Οδηγός του Πολίτη",
    "https://www.odigostoupoliti.eu/epistrofi-enoikiou-2026-choris-aitisi-poia-einai-ta-posa-oi-neoi-dikaiouchoi-kai-pote-plironetai/"
   ],
   "rules": {
    "home": [
     "rent"
    ],
    "cap": {
     "single": [
      25000,
      25000
     ],
     "married": [
      35000,
      35000
     ],
     "kids": [
      [
       39000,
       40000
      ],
      [
       44000,
       45000
      ],
      [
       49000,
       50000
      ],
      [
       54000,
       70000
      ]
     ]
    }
   },
   "en": {
    "title": "Rent Refund",
    "amount": "Up to €800",
    "amountNote": "+€50 for each child",
    "deadline": "Every November",
    "what": "The State gives you back one month's rent a year. It goes straight into your account, as long as you have declared your rent to the tax office.",
    "who": "For tenants with a family income of up to €25,000 (single) or €35,000 (married), plus €5,000 for each child.",
    "docs": [
     "Tax return with the rent you pay filled in",
     "Electronic lease",
     "IBAN registered on myAADE",
     "Proof that you pay your rent through a bank"
    ],
    "steps": [
     "When you file your tax return, enter how much rent you paid and the details of the home.",
     "Log in to myAADE and check that your IBAN is correct.",
     "Pay your rent through a bank, not in cash.",
     "In November, check whether the money has arrived."
    ],
    "tip": "If you forgot to declare your rent, you can correct your tax return. Ask your accountant or the tax office.",
    "src": "Odigos tou Politi (citizen's guide)"
   },
   "sq": {
    "title": "Kthimi i Qirasë",
    "amount": "Deri 800 €",
    "amountNote": "+50 € për çdo fëmijë",
    "deadline": "Çdo nëntor",
    "what": "Shteti ju kthen një qira në vit. Hyn vetë në llogarinë tuaj, mjafton të keni deklaruar qiranë në tatime.",
    "who": "Për qiramarrës me të ardhura familjare deri 25.000 € (beqarë) ose 35.000 € (të martuar), plus 5.000 € për çdo fëmijë.",
    "docs": [
     "Deklaratë tatimore ku shkruhet qiraja që paguani",
     "Kontratë elektronike qiraje",
     "IBAN i deklaruar në myAADE",
     "Dëshmi që e paguani qiranë përmes bankës"
    ],
    "steps": [
     "Kur bëni deklaratën tatimore, shkruani sa qira keni paguar dhe të dhënat e shtëpisë.",
     "Hyni në myAADE dhe kontrolloni që IBAN-i të jetë i saktë.",
     "Paguajeni qiranë përmes bankës, jo me para në dorë.",
     "Në nëntor shihni nëse kanë hyrë paratë."
    ],
    "tip": "Nëse keni harruar të deklaroni qiranë, mund ta korrigjoni deklaratën. Pyesni kontabilistin ose zyrën e tatimeve.",
    "src": "Odigos tou Politi (udhëzues për qytetarët)"
   },
   "ru": {
    "title": "Возврат арендной платы",
    "amount": "До 800 €",
    "amountNote": "+50 € на каждого ребёнка",
    "deadline": "Каждый ноябрь",
    "what": "Государство раз в год возвращает вам одну месячную арендную плату. Деньги приходят на счёт сами, если вы указали аренду в налоговой декларации.",
    "who": "Для арендаторов с семейным доходом до 25 000 € (не в браке) или 35 000 € (в браке) плюс 5 000 € на каждого ребёнка.",
    "docs": [
     "Налоговая декларация, где указана ваша арендная плата",
     "Электронный договор аренды",
     "IBAN, указанный в myAADE",
     "Подтверждение, что вы платите аренду через банк"
    ],
    "steps": [
     "Заполняя налоговую декларацию, укажите, сколько вы заплатили за аренду, и данные жилья.",
     "Войдите в myAADE и проверьте свой IBAN.",
     "Платите за аренду через банк, а не наличными.",
     "В ноябре проверьте, пришли ли деньги."
    ],
    "tip": "Если вы забыли указать аренду, декларацию можно исправить. Спросите бухгалтера или налоговую службу.",
    "src": "Odigos tou Politi (справочник для граждан)"
   }
  },
  {
   "id": "foititiko",
   "slug": "foititiko-stegastiko-epidoma",
   "remind": [
    "2027-06-01",
    "Δες αν άνοιξαν οι αιτήσεις"
   ],
   "cat": "youth",
   "title": "Φοιτητικό Στεγαστικό Επίδομα",
   "amount": "1.500–2.500 €",
   "amountNote": "μία φορά για κάθε έτος σπουδών",
   "status": "soon",
   "deadline": "Συνήθως 1 έως 30 Ιουνίου",
   "what": "Βοήθεια για το ενοίκιο όσων σπουδάζουν μακριά από το σπίτι τους. Το ποσό εξαρτάται από την πόλη και από το αν συγκατοικείς.",
   "who": "Για φοιτητές που νοικιάζουν σε άλλη πόλη από αυτήν όπου μένουν οι γονείς τους. Το οικογενειακό εισόδημα πρέπει να είναι έως 30.000 €, και 3.000 € παραπάνω για κάθε παιδί μετά το πρώτο.",
   "note": "Μόνο αν σπουδάζεις σε άλλη πόλη",
   "docs": [
    "Κωδικοί Taxisnet",
    "Μισθωτήριο για τουλάχιστον 6 μήνες",
    "Ακαδημαϊκή ταυτότητα (πάσο)",
    "Φορολογική δήλωση της οικογένειας",
    "IBAN"
   ],
   "steps": [
    "Περίμενε να ανακοινώσει το Υπουργείο Παιδείας ότι άνοιξαν οι αιτήσεις.",
    "Μπες στην ιστοσελίδα του στεγαστικού επιδόματος με κωδικούς Taxisnet.",
    "Συμπλήρωσε τα στοιχεία της σχολής και του σπιτιού.",
    "Κάνε οριστική υποβολή και αποθήκευσε την αίτηση."
   ],
   "tip": "Από το δεύτερο έτος και μετά, πρέπει να έχεις περάσει τουλάχιστον τα μισά μαθήματα της προηγούμενης χρονιάς.",
   "url": "https://stegastiko.minedu.gov.gr",
   "phases": [
    [
     "2027-05-31",
     "soon"
    ]
   ],
   "src": [
    "Μίτος, Εθνικό Μητρώο Διαδικασιών",
    "https://mitos.gov.gr/index.php/ΔΔ:Στεγαστικό_επίδομα_σε_φοιτητές"
   ],
   "rules": {
    "work": [
     "student"
    ],
    "home": [
     "rent"
    ],
    "cap": {
     "single": [
      30000,
      36000
     ],
     "married": [
      30000,
      36000
     ],
     "kids": [
      [
       30000,
       40000
      ],
      [
       30000,
       40000
      ],
      [
       30000,
       40000
      ],
      [
       30000,
       40000
      ]
     ]
    }
   },
   "en": {
    "title": "Student Housing Benefit",
    "amount": "€1,500–2,500",
    "amountNote": "once for each year of studies",
    "deadline": "Usually 1 to 30 June",
    "note": "Only if you study in another city",
    "what": "Help with rent for people studying away from home. The amount depends on the city and on whether you share a flat with another student.",
    "who": "For students who rent in a different city from the one where their parents live. Family income must be up to €30,000, plus €3,000 for each child after the first.",
    "docs": [
     "Taxisnet codes",
     "Lease for at least 6 months",
     "Student ID card",
     "The family's tax return",
     "IBAN bank account number"
    ],
    "steps": [
     "Wait for the Ministry of Education to announce that applications are open.",
     "Go to the student housing benefit website with Taxisnet codes.",
     "Fill in the details of your school and your home.",
     "Make the final submission and save your application."
    ],
    "tip": "From the second year on, you must have passed at least half of the previous year's courses.",
    "remind": "Check if applications are open",
    "src": "Mitos, National Registry of Procedures"
   },
   "sq": {
    "title": "Ndihma e Banimit për Studentë",
    "amount": "1.500–2.500 €",
    "amountNote": "një herë për çdo vit studimi",
    "deadline": "Zakonisht 1 deri 30 qershor",
    "note": "Vetëm nëse studioni në një qytet tjetër",
    "what": "Ndihmë për qiranë e atyre që studiojnë larg shtëpisë. Shuma varet nga qyteti dhe nga fakti nëse banoni me një student tjetër.",
    "who": "Për studentë që marrin shtëpi me qira në një qytet tjetër nga ai ku banojnë prindërit. Të ardhurat e familjes duhet të jenë deri 30.000 €, plus 3.000 € për çdo fëmijë pas të parit.",
    "docs": [
     "Kodet Taxisnet",
     "Kontratë qiraje për të paktën 6 muaj",
     "Karta e studentit",
     "Deklarata tatimore e familjes",
     "Numri i llogarisë bankare (IBAN)"
    ],
    "steps": [
     "Prisni që Ministria e Arsimit të njoftojë se aplikimet u hapën.",
     "Hyni në faqen e ndihmës së banimit për studentë me kodet Taxisnet.",
     "Plotësoni të dhënat e shkollës dhe të shtëpisë.",
     "Bëni dërgimin përfundimtar dhe ruani aplikimin."
    ],
    "tip": "Nga viti i dytë e më tej, duhet të keni kaluar të paktën gjysmën e lëndëve të vitit të mëparshëm.",
    "remind": "Shihni nëse u hapën aplikimet",
    "src": "Mitos, Regjistri Kombëtar i Procedurave"
   },
   "ru": {
    "title": "Жилищное пособие для студентов",
    "amount": "1 500–2 500 €",
    "amountNote": "один раз за каждый учебный год",
    "deadline": "Обычно с 1 по 30 июня",
    "note": "Только если вы учитесь в другом городе",
    "what": "Помощь с арендой для тех, кто учится вдали от дома. Сумма зависит от города и от того, живёте ли вы вместе с другим студентом.",
    "who": "Для студентов, которые снимают жильё не в том городе, где живут их родители. Доход семьи должен быть до 30 000 € плюс 3 000 € на каждого ребёнка после первого.",
    "docs": [
     "Коды Taxisnet",
     "Договор аренды минимум на 6 месяцев",
     "Студенческий билет",
     "Налоговая декларация семьи",
     "Номер банковского счёта (IBAN)"
    ],
    "steps": [
     "Дождитесь, когда Министерство образования объявит о начале приёма.",
     "Войдите на сайт студенческого жилищного пособия с кодами Taxisnet.",
     "Заполните данные об учёбе и жилье.",
     "Окончательно отправьте заявление и сохраните его."
    ],
    "tip": "Начиная со второго курса нужно сдать не меньше половины предметов прошлого года.",
    "remind": "Проверьте, открыт ли приём заявлений",
    "src": "Mitos, Национальный реестр процедур"
   }
  },
  {
   "id": "youthpass",
   "slug": "youth-pass",
   "remind": [
    "2027-04-01",
    "Ανοίγουν οι αιτήσεις"
   ],
   "cat": "youth",
   "title": "Youth Pass",
   "amount": "150 € τον χρόνο",
   "status": "soon",
   "deadline": "Κάθε χρόνο, 1 Απριλίου έως 15 Μαΐου",
   "what": "Μια ψηφιακή κάρτα με χρήματα για ταξίδια, σινεμά, θέατρα, βιβλία και γυμναστήριο. Τη χρησιμοποιείς από το κινητό σου, όπως μια κανονική κάρτα.",
   "who": "Για νέους που έχουν κλείσει τα 18 ή τα 19 μέχρι το τέλος της προηγούμενης χρονιάς. Δεν παίζει ρόλο το εισόδημα.",
   "note": "Μόνο αν είσαι 18 ή 19 χρονών",
   "docs": [
    "Κωδικοί Taxisnet στο δικό σου όνομα",
    "Κινητό και email",
    "Εγγραφή στο Εθνικό Μητρώο Επικοινωνίας"
   ],
   "steps": [
    "Αν δεν έχεις κωδικούς Taxisnet, βγάλ' τους από τώρα.",
    "Όταν ανοίξει η πλατφόρμα, μπες στο vouchers.gov.gr.",
    "Διάλεξε την τράπεζα που θα εκδώσει την κάρτα. Δεν χρειάζεται να είσαι πελάτης της.",
    "Πρόσθεσε την κάρτα στο κινητό σου μόλις εγκριθεί."
   ],
   "tip": "Η αίτηση γίνεται μία φορά. Τη δεύτερη χρονιά τα χρήματα μπαίνουν μόνα τους.",
   "url": "https://vouchers.gov.gr",
   "phases": [
    [
     "2027-03-31",
     "soon"
    ],
    [
     "2027-05-15",
     "open"
    ],
    [
     "2028-03-31",
     "closed"
    ]
   ],
   "src": [
    "Taxheaven, ανακοίνωση υπουργείου",
    "https://www.taxheaven.gr/news/73242/xekinhsan-oi-aithseis-gia-to-youth-pass-2026"
   ],
   "rules": {
    "age": [
     "18-29"
    ]
   },
   "en": {
    "title": "Youth Pass",
    "amount": "€150 a year",
    "deadline": "Every year, 1 April to 15 May",
    "note": "Only if you are 18 or 19",
    "what": "A digital card with money for travel, cinema, theatre, books and the gym. You use it from your phone like a normal card.",
    "who": "For young people who turned 18 or 19 by the end of the previous year. Income does not matter.",
    "docs": [
     "Taxisnet codes in your own name",
     "Mobile phone and email",
     "Registration in the National Contact Registry"
    ],
    "steps": [
     "If you don't have Taxisnet codes, get them now.",
     "When the platform opens, go to vouchers.gov.gr.",
     "Choose the bank that will issue the card. You don't need to be its customer.",
     "Add the card to your phone once you are approved."
    ],
    "tip": "You apply once. In the second year the money arrives automatically.",
    "remind": "Applications open",
    "src": "Taxheaven, ministry announcement"
   },
   "sq": {
    "title": "Youth Pass",
    "amount": "150 € në vit",
    "deadline": "Çdo vit, 1 prill deri 15 maj",
    "note": "Vetëm nëse jeni 18 ose 19 vjeç",
    "what": "Një kartë digjitale me para për udhëtime, kinema, teatër, libra dhe palestër. E përdorni nga telefoni si një kartë normale.",
    "who": "Për të rinj që kanë mbushur 18 ose 19 vjeç deri në fund të vitit të kaluar. Të ardhurat nuk kanë rëndësi.",
    "docs": [
     "Kodet Taxisnet në emrin tuaj",
     "Telefon celular dhe email",
     "Regjistrim në Regjistrin Kombëtar të Komunikimit"
    ],
    "steps": [
     "Nëse nuk keni kode Taxisnet, merrini që tani.",
     "Kur të hapet platforma, hyni në vouchers.gov.gr.",
     "Zgjidhni bankën që do të lëshojë kartën. Nuk duhet të jeni klient i saj.",
     "Shtoni kartën në telefon sapo të miratohet."
    ],
    "tip": "Aplikimi bëhet një herë. Vitin e dytë paratë hyjnë vetë.",
    "remind": "Hapen aplikimet",
    "src": "Taxheaven, njoftim i ministrisë"
   },
   "ru": {
    "title": "Youth Pass",
    "amount": "150 € в год",
    "deadline": "Каждый год с 1 апреля по 15 мая",
    "note": "Только если вам 18 или 19 лет",
    "what": "Цифровая карта с деньгами на поездки, кино, театр, книги и спортзал. Ею пользуются с телефона, как обычной картой.",
    "who": "Для молодых людей, которым исполнилось 18 или 19 лет к концу прошлого года. Доход не важен.",
    "docs": [
     "Коды Taxisnet на ваше имя",
     "Мобильный телефон и email",
     "Регистрация в Национальном реестре контактов"
    ],
    "steps": [
     "Если у вас нет кодов Taxisnet, получите их заранее.",
     "Когда платформа откроется, зайдите на vouchers.gov.gr.",
     "Выберите банк, который выпустит карту. Быть его клиентом не нужно.",
     "После одобрения добавьте карту в телефон."
    ],
    "tip": "Заявление подают один раз. На второй год деньги приходят сами.",
    "remind": "Начинается приём заявлений",
    "src": "Taxheaven, объявление министерства"
   }
  },
  {
   "id": "paidi",
   "slug": "epidoma-paidiou-a21",
   "remind": [
    "2027-01-15",
    "Τελευταία ημέρα για αίτηση"
   ],
   "cat": "family",
   "title": "Επίδομα Παιδιού (Α21)",
   "amount": "28–140 € τον μήνα",
   "amountNote": "για κάθε παιδί",
   "status": "open",
   "deadline": "Έως 15 Ιανουαρίου 2027 για τα χρήματα του 2026",
   "what": "Χρήματα για κάθε παιδί που μεγαλώνεις, που μπαίνουν στον λογαριασμό κάθε δύο μήνες. Το ποσό αλλάζει ανάλογα με το εισόδημα και το πόσα παιδιά έχεις.",
   "who": "Για οικογένειες με παιδιά έως 18 χρονών, ή έως 24 αν σπουδάζουν. Το όριο εισοδήματος ανεβαίνει με κάθε παιδί. Πρέπει να ζεις μόνιμα στην Ελλάδα τα τελευταία 5 χρόνια, ή 12 αν είσαι από χώρα εκτός Ευρωπαϊκής Ένωσης.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Τελευταία φορολογική δήλωση",
    "ΑΜΚΑ των παιδιών",
    "Όνομα σχολείου, τάξη και αριθμός μητρώου του μαθητή",
    "IBAN"
   ],
   "steps": [
    "Κάνε πρώτα τη φορολογική σου δήλωση.",
    "Πάτησε το μπλε κουμπί και μπες στην πλατφόρμα Α21 με κωδικούς Taxisnet.",
    "Έλεγξε τα στοιχεία των παιδιών και του σχολείου τους.",
    "Κάνε οριστική υποβολή. Η προσωρινή αποθήκευση δεν αρκεί."
   ],
   "tip": "Χρειάζεται νέα αίτηση κάθε χρόνο. Οι αιτήσεις της νέας χρονιάς ανοίγουν συνήθως μεταξύ τέλους Φεβρουαρίου και αρχών Μαρτίου.",
   "url": "https://www.gov.gr/el/services/1002214/epidoma-paidiou",
   "phases": [
    [
     "2027-01-15",
     "open"
    ],
    [
     "2027-02-25",
     "soon",
     "Νέες αιτήσεις από τέλη Φεβρουαρίου"
    ],
    [
     "9999-12-31",
     "check",
     "Νέα αίτηση κάθε χρόνο"
    ]
   ],
   "src": [
    "Μίτος, Εθνικό Μητρώο Διαδικασιών",
    "https://mitos.gov.gr/index.php/ΔΔ:Επίδομα_παιδιού"
   ],
   "rules": {
    "family": [
     "kids"
    ],
    "cap": {
     "kids": [
      [
       22500,
       26250
      ],
      [
       26250,
       30000
      ],
      [
       30000,
       33750
      ],
      [
       33750,
       48750
      ]
     ]
    }
   },
   "en": {
    "title": "Child Benefit (A21)",
    "amount": "€28–140 a month",
    "amountNote": "for each child",
    "deadline": "Until 15 January 2027 for the 2026 money",
    "what": "Money for each child you are raising, paid into your account every two months. The amount depends on your income and how many children you have.",
    "who": "For families with children up to 18, or up to 24 if they are studying. The income limit goes up with each child. You must have lived permanently in Greece for the last 5 years, or 12 if you are from a country outside the European Union.",
    "docs": [
     "Taxisnet codes",
     "Latest tax return",
     "The children's AMKA numbers",
     "School name, class and pupil registration number",
     "IBAN bank account number"
    ],
    "steps": [
     "File your tax return first.",
     "Press the blue button and enter the A21 platform with Taxisnet codes.",
     "Check the details of your children and their school.",
     "Make the final submission. Saving a draft is not enough."
    ],
    "tip": "You need a new application every year. The new year's applications usually open between late February and early March.",
    "phases": [
     null,
     "New applications from late February",
     "New application every year"
    ],
    "remind": "Last day to apply",
    "src": "Mitos, National Registry of Procedures"
   },
   "sq": {
    "title": "Ndihma për Fëmijët (A21)",
    "amount": "28–140 € në muaj",
    "amountNote": "për çdo fëmijë",
    "deadline": "Deri më 15 janar 2027 për paratë e vitit 2026",
    "what": "Para për çdo fëmijë që rritni, që hyjnë në llogari çdo dy muaj. Shuma varet nga të ardhurat dhe nga numri i fëmijëve.",
    "who": "Për familje me fëmijë deri 18 vjeç, ose deri 24 nëse studiojnë. Kufiri i të ardhurave rritet me çdo fëmijë. Duhet të keni banim të përhershëm në Greqi për 5 vitet e fundit, ose 12 vite nëse jeni nga një vend jashtë Bashkimit Evropian, si Shqipëria.",
    "docs": [
     "Kodet Taxisnet",
     "Deklarata e fundit tatimore",
     "AMKA e fëmijëve",
     "Emri i shkollës, klasa dhe numri i regjistrit të nxënësit",
     "Numri i llogarisë bankare (IBAN)"
    ],
    "steps": [
     "Bëni në fillim deklaratën tatimore.",
     "Shtypni butonin blu dhe hyni në platformën A21 me kodet Taxisnet.",
     "Kontrolloni të dhënat e fëmijëve dhe të shkollës së tyre.",
     "Bëni dërgimin përfundimtar. Ruajtja e përkohshme nuk mjafton."
    ],
    "tip": "Duhet aplikim i ri çdo vit. Aplikimet e vitit të ri hapen zakonisht nga fundi i shkurtit deri në fillim të marsit.",
    "phases": [
     null,
     "Aplikime të reja nga fundi i shkurtit",
     "Aplikim i ri çdo vit"
    ],
    "remind": "Dita e fundit për aplikim",
    "src": "Mitos, Regjistri Kombëtar i Procedurave"
   },
   "ru": {
    "title": "Пособие на ребёнка (A21)",
    "amount": "28–140 € в месяц",
    "amountNote": "на каждого ребёнка",
    "deadline": "До 15 января 2027 года за 2026 год",
    "what": "Деньги на каждого ребёнка, которые приходят на счёт раз в два месяца. Сумма зависит от дохода и числа детей.",
    "who": "Для семей с детьми до 18 лет или до 24 лет, если они учатся. Предел дохода растёт с каждым ребёнком. Нужно постоянно жить в Греции последние 5 лет или 12 лет, если вы из страны за пределами Европейского союза.",
    "docs": [
     "Коды Taxisnet",
     "Последняя налоговая декларация",
     "AMKA детей",
     "Название школы, класс и регистрационный номер ученика",
     "Номер банковского счёта (IBAN)"
    ],
    "steps": [
     "Сначала подайте налоговую декларацию.",
     "Нажмите синюю кнопку и войдите на платформу A21 с кодами Taxisnet.",
     "Проверьте данные детей и их школы.",
     "Окончательно отправьте заявление. Сохранить черновик недостаточно."
    ],
    "tip": "Каждый год нужно новое заявление. Приём за новый год обычно открывается между концом февраля и началом марта.",
    "phases": [
     null,
     "Новые заявления с конца февраля",
     "Новое заявление каждый год"
    ],
    "remind": "Последний день подачи заявления",
    "src": "Mitos, Национальный реестр процедур"
   }
  },
  {
   "id": "gennisi",
   "slug": "epidoma-gennisis",
   "cat": "family",
   "title": "Επίδομα Γέννησης",
   "amount": "2.400 € και πάνω",
   "amountNote": "ανάλογα με το πόσα παιδιά έχεις",
   "status": "open",
   "deadline": "Έως 3 μήνες μετά τη γέννα",
   "what": "Χρήματα που παίρνει η μητέρα για κάθε παιδί που γεννιέται, σε δύο δόσεις. Είναι 2.400 € για το πρώτο, 2.700 € για το δεύτερο, 3.000 € για το τρίτο, 4.500 € για το τέταρτο και 1.000 € παραπάνω για κάθε επόμενο.",
   "who": "Για σχεδόν όλες τις οικογένειες, γιατί το όριο εισοδήματος είναι ψηλό. Μητέρες από χώρα εκτός Ευρωπαϊκής Ένωσης πρέπει επίσης να ζουν νόμιμα στην Ελλάδα τα τελευταία 12 χρόνια.",
   "docs": [
    "Κωδικοί Taxisnet της μητέρας",
    "ΑΜΚΑ του μωρού",
    "IBAN στο όνομα της μητέρας",
    "Τελευταία φορολογική δήλωση"
   ],
   "steps": [
    "Δήλωσε τη γέννηση στο ληξιαρχείο. Γίνεται και από το μαιευτήριο.",
    "Πες ότι θέλεις και το επίδομα την ώρα που κάνεις τη δήλωση.",
    "Αν δεν το ζήτησες τότε, κάνε την αίτηση από το gov.gr μέσα σε τρεις μήνες.",
    "Έλεγξε ότι το IBAN είναι σωστό."
   ],
   "url": "https://www.gov.gr/el/services/1001453/epidoma-genneses",
   "tip": "Αν απέκτησες τέταρτο ή επόμενο παιδί μέσα στο 2026 με το παλιό ποσό, η διαφορά πληρώνεται χωρίς νέα αίτηση.",
   "src": [
    "Εφημερίδα της Κυβερνήσεως, νόμος 5355/2026, άρθρο 23",
    "https://api.et.gr/apiFEK/1/2026/188/pdf"
   ],
   "rules": {
    "extra": [
     "baby"
    ],
    "cap": {
     "single": [
      60000,
      60000
     ],
     "married": [
      70000,
      70000
     ],
     "kids": [
      [
       60000,
       70000
      ],
      [
       70000,
       80000
      ],
      [
       80000,
       90000
      ],
      [
       90000,
       130000
      ]
     ]
    }
   },
   "en": {
    "title": "Birth Benefit",
    "amount": "€2,400 and up",
    "amountNote": "depending on how many children you have",
    "deadline": "Up to 3 months after the birth",
    "what": "Money the mother receives for each child born, in two payments. It is €2,400 for the first child, €2,700 for the second, €3,000 for the third, €4,500 for the fourth and €1,000 more for each one after that.",
    "who": "For almost all families, because the income limit is high. Mothers from countries outside the European Union must also have lived legally in Greece for the last 12 years.",
    "docs": [
     "The mother's Taxisnet codes",
     "The baby's AMKA",
     "IBAN bank account number in the mother's name",
     "Latest tax return"
    ],
    "steps": [
     "Register the birth at the registry office. The maternity hospital can do it too.",
     "Say that you also want the benefit when you register the birth.",
     "If you didn't ask then, apply on gov.gr within three months.",
     "Check that the IBAN is correct."
    ],
    "tip": "If you had a fourth or later child in 2026 and got the old amount, the difference is paid without a new application.",
    "src": "Government Gazette, Law 5355/2026, article 23"
   },
   "sq": {
    "title": "Ndihma e Lindjes",
    "amount": "2.400 € e lart",
    "amountNote": "sipas numrit të fëmijëve",
    "deadline": "Deri 3 muaj pas lindjes",
    "what": "Para që merr nëna për çdo fëmijë që lind, në dy këste. Janë 2.400 € për të parin, 2.700 € për të dytin, 3.000 € për të tretin, 4.500 € për të katërtin dhe 1.000 € më shumë për çdo fëmijë tjetër.",
    "who": "Pothuajse për të gjitha familjet, sepse kufiri i të ardhurave është i lartë. Nënat nga vende jashtë Bashkimit Evropian duhet edhe të kenë jetuar ligjërisht në Greqi 12 vitet e fundit.",
    "docs": [
     "Kodet Taxisnet të nënës",
     "AMKA e foshnjës",
     "Numri i llogarisë bankare (IBAN) në emrin e nënës",
     "Deklarata e fundit tatimore"
    ],
    "steps": [
     "Regjistroni lindjen në gjendjen civile. Bëhet edhe nga materniteti.",
     "Thoni se doni edhe ndihmën kur bëni regjistrimin.",
     "Nëse nuk e kërkuat atëherë, aplikoni në gov.gr brenda tre muajve.",
     "Kontrolloni që IBAN-i të jetë i saktë."
    ],
    "tip": "Nëse keni pasur fëmijën e katërt ose një tjetër pas tij në vitin 2026 dhe morët shumën e vjetër, diferenca paguhet pa aplikim të ri.",
    "src": "Gazeta Zyrtare greke, ligji 5355/2026, neni 23"
   },
   "ru": {
    "title": "Пособие при рождении ребёнка",
    "amount": "От 2 400 €",
    "amountNote": "зависит от числа детей",
    "deadline": "До 3 месяцев после родов",
    "what": "Деньги, которые мать получает за каждого родившегося ребёнка, двумя выплатами. Это 2 400 € за первого, 2 700 € за второго, 3 000 € за третьего, 4 500 € за четвёртого и на 1 000 € больше за каждого следующего.",
    "who": "Почти для всех семей, потому что предел дохода высокий. Матери из стран за пределами Европейского союза должны также законно жить в Греции последние 12 лет.",
    "docs": [
     "Коды Taxisnet матери",
     "AMKA ребёнка",
     "Номер банковского счёта (IBAN) на имя матери",
     "Последняя налоговая декларация"
    ],
    "steps": [
     "Зарегистрируйте рождение в загсе (lixiarcheio). Это можно сделать и через роддом.",
     "При регистрации скажите, что хотите получить и пособие.",
     "Если вы не попросили сразу, подайте заявление на gov.gr в течение трёх месяцев.",
     "Проверьте, правильно ли указан IBAN."
    ],
    "tip": "Если в 2026 году у вас родился четвёртый или следующий ребёнок и вы получили старую сумму, разницу выплатят без нового заявления.",
    "src": "Правительственный вестник Греции, закон 5355/2026, статья 23"
   }
  },
  {
   "id": "voucher",
   "slug": "voucher-katartisis-dypa",
   "cat": "work",
   "title": "Voucher Κατάρτισης ΔΥΠΑ",
   "amount": "5 € για κάθε ώρα μαθήματος",
   "status": "check",
   "deadline": "Κάθε πρόγραμμα έχει δική του ημερομηνία",
   "what": "Παρακολουθείς ένα δωρεάν σεμινάριο, συνήθως από το σπίτι, και πληρώνεσαι όταν το τελειώσεις. Στο τέλος δίνεις εξετάσεις και παίρνεις πιστοποιητικό.",
   "who": "Για ανέργους με κάρτα ανεργίας και, σε κάποιους κύκλους, για εργαζομένους.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Κάρτα ανεργίας σε ισχύ ή στοιχεία της δουλειάς σου",
    "Τίτλος σπουδών",
    "IBAN"
   ],
   "steps": [
    "Δες στο voucher.gov.gr ποια προγράμματα είναι ανοιχτά.",
    "Κάνε αίτηση για να μπεις στη λίστα και κράτα τον κωδικό σου.",
    "Διάλεξε σεμινάριο και κέντρο κατάρτισης.",
    "Ολοκλήρωσε τα μαθήματα και δώσε τις εξετάσεις για να πληρωθείς."
   ],
   "tip": "Στα προγράμματα του 2026 το ποσό ήταν από 400 έως 2.000 €, ανάλογα με τις ώρες. Δεν πληρώνεις ποτέ εσύ για να μπεις. Αν σου ζητήσουν χρήματα, μην προχωρήσεις.",
   "url": "https://www.voucher.gov.gr",
   "src": [
    "Alfavita, ανακοίνωση ΔΥΠΑ",
    "https://www.alfavita.gr/oikonomia/571144_dypa-min-hasete-voucher-eos-2000-eyro-ti-na-kanete-mehri-tis-13-dekembrioy"
   ],
   "rules": {
    "age": [
     "18-29",
     "30-64"
    ],
    "work": [
     "unemployed",
     "employee"
    ]
   },
   "en": {
    "title": "DYPA Training Voucher",
    "amount": "€5 for each hour of class",
    "deadline": "Each programme has its own date",
    "what": "You attend a free course, usually from home, and get paid when you finish it. At the end you take an exam and get a certificate.",
    "who": "For unemployed people with an unemployment card and, in some rounds, for employees.",
    "docs": [
     "Taxisnet codes",
     "Valid unemployment card or your job details",
     "School or university certificate",
     "IBAN bank account number"
    ],
    "steps": [
     "See which programmes are open on voucher.gov.gr.",
     "Apply to join the list and keep your code.",
     "Choose a course and a training centre.",
     "Finish the lessons and take the exam to get paid."
    ],
    "tip": "In the 2026 programmes the amount was €400 to €2,000, depending on the hours. You never pay to join. If someone asks you for money, do not go ahead.",
    "src": "Alfavita, DYPA announcement"
   },
   "sq": {
    "title": "Voucher Trajnimi i DYPA",
    "amount": "5 € për çdo orë mësimi",
    "deadline": "Çdo program ka datën e vet",
    "what": "Ndiqni një kurs falas, zakonisht nga shtëpia, dhe paguheni kur ta mbaroni. Në fund jepni provim dhe merrni certifikatë.",
    "who": "Për të papunë me kartë papunësie dhe, në disa raste, për të punësuar.",
    "docs": [
     "Kodet Taxisnet",
     "Kartë papunësie në fuqi ose të dhënat e punës suaj",
     "Diplomë shkolle ose universiteti",
     "Numri i llogarisë bankare (IBAN)"
    ],
    "steps": [
     "Shihni në voucher.gov.gr cilat programe janë hapur.",
     "Aplikoni për të hyrë në listë dhe mbani kodin tuaj.",
     "Zgjidhni kursin dhe qendrën e trajnimit.",
     "Mbaroni mësimet dhe jepni provimin që të paguheni."
    ],
    "tip": "Në programet e vitit 2026 shuma ishte 400 deri 2.000 €, sipas orëve. Ju nuk paguani kurrë për të hyrë. Nëse ju kërkojnë para, mos vazhdoni.",
    "src": "Alfavita, njoftim i DYPA"
   },
   "ru": {
    "title": "Ваучер DYPA на обучение",
    "amount": "5 € за каждый час занятий",
    "deadline": "У каждой программы свои даты",
    "what": "Вы проходите бесплатный курс, обычно из дома, и получаете деньги, когда его закончите. В конце сдаёте экзамен и получаете сертификат.",
    "who": "Для безработных с картой безработного, а в некоторых программах и для работающих.",
    "docs": [
     "Коды Taxisnet",
     "Действующая карта безработного или данные о вашей работе",
     "Документ об образовании",
     "Номер банковского счёта (IBAN)"
    ],
    "steps": [
     "Посмотрите на voucher.gov.gr, какие программы открыты.",
     "Подайте заявление, чтобы попасть в список, и сохраните свой код.",
     "Выберите курс и учебный центр.",
     "Закончите занятия и сдайте экзамен, чтобы получить деньги."
    ],
    "tip": "В программах 2026 года сумма была от 400 до 2 000 €, в зависимости от часов. Вы никогда не платите за участие. Если у вас просят деньги, откажитесь.",
    "src": "Alfavita, объявление DYPA"
   }
  },
  {
   "id": "anergia",
   "slug": "epidoma-anergias",
   "cat": "work",
   "title": "Επίδομα Ανεργίας",
   "amount": "Έως 565 € τον μήνα",
   "status": "open",
   "deadline": "Έως 60 ημέρες από την απόλυση",
   "what": "Μηνιαία βοήθεια όταν χάσεις τη δουλειά σου, μέχρι να βρεις την επόμενη. Κρατάει από 5 έως 12 μήνες, ανάλογα με το πόσο καιρό δούλευες.",
   "who": "Για όσους απολύθηκαν ή τελείωσε η σύμβασή τους και έχουν αρκετά ένσημα. Αν παραιτήθηκες μόνος σου, συνήθως δεν το δικαιούσαι.",
   "note": "Μόνο αν σταμάτησες πρόσφατα τη δουλειά",
   "docs": [
    "Κωδικοί Taxisnet",
    "Έγγραφο απόλυσης ή λήξης σύμβασης",
    "ΑΜΚΑ",
    "Στοιχεία διεύθυνσης, όπως ένας λογαριασμός ρεύματος",
    "IBAN"
   ],
   "steps": [
    "Κάνε πρώτα εγγραφή στο μητρώο ανέργων της ΔΥΠΑ και βγάλε κάρτα ανεργίας.",
    "Στο gov.gr γράψε στην αναζήτηση «τακτική επιδότηση ανεργίας».",
    "Συμπλήρωσε την αίτηση μέσα σε 60 ημέρες. Αν περάσουν, χάνεις το δικαίωμα.",
    "Δήλωνε παρουσία στη ΔΥΠΑ όποτε σου ζητηθεί, για να μη διακοπεί."
   ],
   "url": "https://mitos.gov.gr/index.php/ΔΔ:Τακτική_Επιδότηση_Ανεργίας",
   "infoOnly": true,
   "amountNote": "για 5 έως 12 μήνες",
   "src": [
    "Taxheaven και Μίτος",
    "https://www.taxheaven.gr/circulars/7927/arora-epidoma-anergias-proypooeseis-posa-diarkeia-epidothshs"
   ],
   "rules": {
    "age": [
     "18-29",
     "30-64"
    ],
    "work": [
     "unemployed"
    ]
   },
   "en": {
    "title": "Unemployment Benefit",
    "amount": "Up to €565 a month",
    "amountNote": "for 5 to 12 months",
    "deadline": "Up to 60 days after losing the job",
    "note": "Only if you recently stopped working",
    "what": "Monthly help when you lose your job, until you find the next one. It lasts 5 to 12 months, depending on how long you worked.",
    "who": "For people who were dismissed or whose contract ended, and who have enough insured working days. If you resigned yourself, you usually can't get it.",
    "docs": [
     "Taxisnet codes",
     "Dismissal or end-of-contract document",
     "AMKA (social security number)",
     "Proof of address, such as an electricity bill",
     "IBAN bank account number"
    ],
    "steps": [
     "First register as unemployed with DYPA and get an unemployment card.",
     "On gov.gr, search for «τακτική επιδότηση ανεργίας» (regular unemployment benefit).",
     "Fill in the application within 60 days. After that you lose the right to it.",
     "Report to DYPA whenever you are asked, so that payments don't stop."
    ],
    "src": "Taxheaven and Mitos"
   },
   "sq": {
    "title": "Ndihma e Papunësisë",
    "amount": "Deri 565 € në muaj",
    "amountNote": "për 5 deri 12 muaj",
    "deadline": "Deri 60 ditë pas largimit nga puna",
    "note": "Vetëm nëse keni lënë punën së fundmi",
    "what": "Ndihmë mujore kur humbni punën, derisa të gjeni tjetrën. Zgjat 5 deri 12 muaj, sipas kohës që keni punuar.",
    "who": "Për ata që u pushuan nga puna ose u mbaroi kontrata dhe kanë mjaft ditë sigurimi (ensima). Nëse dhatë dorëheqjen vetë, zakonisht nuk ju takon.",
    "docs": [
     "Kodet Taxisnet",
     "Dokumenti i pushimit nga puna ose i mbarimit të kontratës",
     "AMKA",
     "Dëshmi adrese, si një faturë drite",
     "Numri i llogarisë bankare (IBAN)"
    ],
    "steps": [
     "Regjistrohuni në fillim si i papunë në DYPA dhe merrni kartën e papunësisë.",
     "Në gov.gr kërkoni «τακτική επιδότηση ανεργίας» (ndihma e rregullt e papunësisë).",
     "Plotësoni aplikimin brenda 60 ditëve. Pas kësaj e humbni të drejtën.",
     "Paraqituni në DYPA sa herë t'ju kërkohet, që të mos ndërpritet pagesa."
    ],
    "src": "Taxheaven dhe Mitos"
   },
   "ru": {
    "title": "Пособие по безработице",
    "amount": "До 565 € в месяц",
    "amountNote": "от 5 до 12 месяцев",
    "deadline": "До 60 дней после увольнения",
    "note": "Только если вы недавно потеряли работу",
    "what": "Ежемесячная помощь, если вы потеряли работу, пока не найдёте новую. Её платят от 5 до 12 месяцев, в зависимости от того, сколько вы работали.",
    "who": "Для тех, кого уволили или у кого закончился договор и кто имеет достаточно страховых дней (ensima). Если вы уволились сами, пособие обычно не положено.",
    "docs": [
     "Коды Taxisnet",
     "Документ об увольнении или окончании договора",
     "AMKA",
     "Подтверждение адреса, например счёт за электричество",
     "Номер банковского счёта (IBAN)"
    ],
    "steps": [
     "Сначала зарегистрируйтесь в DYPA как безработный и получите карту безработного.",
     "На gov.gr введите в поиск «τακτική επιδότηση ανεργίας» (обычное пособие по безработице).",
     "Подайте заявление в течение 60 дней. Потом вы потеряете право на пособие.",
     "Отмечайтесь в DYPA, когда вас просят, чтобы выплаты не прекратились."
    ],
    "src": "Taxheaven и Mitos"
   }
  },
  {
   "id": "tourismos",
   "slug": "koinonikos-tourismos",
   "remind": [
    "2027-04-01",
    "Δες αν άνοιξαν οι αιτήσεις"
   ],
   "cat": "work",
   "title": "Κοινωνικός Τουρισμός",
   "amount": "Έως 6 νύχτες διακοπών",
   "amountNote": "και περισσότερες σε ορισμένες περιοχές",
   "status": "closed",
   "deadline": "Νέες αιτήσεις την άνοιξη του 2027",
   "what": "Κάνεις διακοπές σε ξενοδοχείο και το κράτος πληρώνει μεγάλο μέρος της διαμονής. Εσύ δίνεις μόνο ένα μικρό ποσό.",
   "who": "Για εργαζομένους με ένσημα και για ανέργους με κάρτα. Αν οι αιτήσεις είναι πολλές, προηγούνται όσοι έχουν χαμηλότερο εισόδημα και παιδιά.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Τελευταία φορολογική δήλωση",
    "ΑΜΚΑ για εσένα και τα μέλη της οικογένειας",
    "Κάρτα ανεργίας, αν είσαι άνεργος"
   ],
   "steps": [
    "Κάνε αίτηση στο gov.gr όταν ανοίξει. Οι πρώτες ημέρες πάνε με το τελευταίο ψηφίο του ΑΦΜ.",
    "Περίμενε τα αποτελέσματα της ΔΥΠΑ.",
    "Διάλεξε ξενοδοχείο από τη λίστα της ΔΥΠΑ και κλείσε απευθείας με αυτό.",
    "Δείξε τον αριθμό του voucher όταν φτάσεις."
   ],
   "tip": "Αν έκανες αίτηση και εγκρίθηκες την άνοιξη του 2026, το voucher σου ισχύει ακόμη.",
   "url": "https://www.gov.gr/el/services/1001336/koinonikos-tourismos",
   "phases": [
    [
     "2027-03-31",
     "closed"
    ]
   ],
   "src": [
    "gov.gr",
    "https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/koinonikos-tourismos"
   ],
   "rules": {
    "work": [
     "employee",
     "unemployed"
    ]
   },
   "en": {
    "title": "Social Tourism (subsidised holidays)",
    "amount": "Up to 6 nights of holiday",
    "amountNote": "and more in certain areas",
    "deadline": "New applications in spring 2027",
    "what": "You go on holiday to a hotel and the State pays a large part of the stay. You pay only a small amount.",
    "who": "For insured employees and for unemployed people with a card. If there are many applications, people with lower income and children go first.",
    "docs": [
     "Taxisnet codes",
     "Latest tax return",
     "AMKA for you and your family members",
     "Unemployment card, if you are unemployed"
    ],
    "steps": [
     "Apply on gov.gr when it opens. The first days go by the last digit of your tax number (AFM).",
     "Wait for the results from DYPA.",
     "Choose a hotel from the DYPA list and book directly with it.",
     "Show your voucher number when you arrive."
    ],
    "tip": "If you applied and were approved in spring 2026, your voucher is still valid.",
    "remind": "Check if applications are open",
    "src": "gov.gr"
   },
   "sq": {
    "title": "Turizmi Social (pushime me ndihmën e shtetit)",
    "amount": "Deri 6 net pushimi",
    "amountNote": "dhe më shumë në disa zona",
    "deadline": "Aplikime të reja në pranverën e 2027",
    "what": "Bëni pushime në hotel dhe shteti paguan një pjesë të madhe të qëndrimit. Ju paguani vetëm një shumë të vogël.",
    "who": "Për të punësuar me sigurime dhe për të papunë me kartë. Nëse ka shumë aplikime, kanë përparësi ata me të ardhura më të ulëta dhe me fëmijë.",
    "docs": [
     "Kodet Taxisnet",
     "Deklarata e fundit tatimore",
     "AMKA për ju dhe anëtarët e familjes",
     "Karta e papunësisë, nëse jeni i papunë"
    ],
    "steps": [
     "Aplikoni në gov.gr kur të hapet. Ditët e para shkojnë sipas shifrës së fundit të AFM.",
     "Prisni rezultatet nga DYPA.",
     "Zgjidhni hotelin nga lista e DYPA dhe rezervoni drejtpërdrejt me të.",
     "Tregoni numrin e voucher-it kur të mbërrini."
    ],
    "tip": "Nëse aplikuat dhe u miratuat në pranverën e 2026, voucher-i juaj vlen ende.",
    "remind": "Shihni nëse u hapën aplikimet",
    "src": "gov.gr"
   },
   "ru": {
    "title": "Социальный туризм (отдых с помощью государства)",
    "amount": "До 6 ночей отдыха",
    "amountNote": "в некоторых районах больше",
    "deadline": "Новые заявления весной 2027 года",
    "what": "Вы отдыхаете в гостинице, а государство оплачивает большую часть проживания. Вы платите только небольшую сумму.",
    "who": "Для работающих со страховкой и для безработных с картой. Если заявлений много, первыми идут люди с более низким доходом и с детьми.",
    "docs": [
     "Коды Taxisnet",
     "Последняя налоговая декларация",
     "AMKA для вас и членов семьи",
     "Карта безработного, если вы не работаете"
    ],
    "steps": [
     "Подайте заявление на gov.gr, когда откроется приём. В первые дни приём идёт по последней цифре AFM.",
     "Дождитесь результатов DYPA.",
     "Выберите гостиницу из списка DYPA и забронируйте напрямую.",
     "По приезде покажите номер ваучера."
    ],
    "tip": "Если вы подали заявление и получили одобрение весной 2026 года, ваш ваучер ещё действует.",
    "remind": "Проверьте, открыт ли приём заявлений",
    "src": "gov.gr"
   }
  },
  {
   "id": "thermansi",
   "slug": "epidoma-thermansis",
   "remind": [
    "2027-04-29",
    "Αν έκανες αίτηση: τελευταία ημέρα για αποδείξεις από ξύλα και πέλετ"
   ],
   "cat": "energy",
   "title": "Επίδομα Θέρμανσης",
   "amount": "100–1.560 €",
   "amountNote": "ανάλογα με την περιοχή και το καύσιμο",
   "status": "closed",
   "deadline": "Έληξε στις 4 Δεκεμβρίου 2026",
   "what": "Βοήθεια για να ζεσταίνεις το σπίτι σου τον χειμώνα, με πετρέλαιο, αέριο, ρεύμα, ξύλα ή πέλετ. Σε πιο κρύες περιοχές παίρνεις περισσότερα.",
   "who": "Για εισόδημα έως 16.000 € (άγαμοι) ή 24.000 € (έγγαμοι), και 5.000 € παραπάνω για κάθε παιδί.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Αριθμός παροχής ρεύματος",
    "Τιμολόγια ή αποδείξεις για αέριο, ξύλα ή πέλετ",
    "IBAN δηλωμένο στο myAADE"
   ],
   "steps": [
    "Μπες στο myAADE και άνοιξε την εφαρμογή «myΘέρμανση».",
    "Συμπλήρωσε τα στοιχεία του σπιτιού και το είδος θέρμανσης.",
    "Κάνε οριστική υποβολή μέσα στην προθεσμία.",
    "Πρόσθεσε τις αποδείξεις όσο αγοράζεις καύσιμα."
   ],
   "tip": "Έκανες ήδη αίτηση; Για ξύλα και πέλετ πρέπει να περάσεις τις αποδείξεις έως τις 29 Απριλίου 2027.",
   "url": "https://myaade.gov.gr",
   "phases": [
    [
     "2027-10-31",
     "closed"
    ]
   ],
   "src": [
    "TaxRevenue, με βάση την απόφαση Α.1230/2026",
    "https://taxrevenue.gr/epidoma-thermansis-2026-2027-dikaiouxoi-kritiria/"
   ],
   "rules": {
    "home": [
     "rent",
     "own"
    ],
    "cap": {
     "single": [
      16000,
      16000
     ],
     "married": [
      24000,
      24000
     ],
     "kids": [
      [
       29000,
       29000
      ],
      [
       34000,
       34000
      ],
      [
       39000,
       39000
      ],
      [
       44000,
       59000
      ]
     ]
    }
   },
   "en": {
    "title": "Heating Benefit",
    "amount": "€100–1,560",
    "amountNote": "depending on the area and the fuel",
    "deadline": "Ended on 4 December 2026",
    "what": "Help to heat your home in winter with oil, gas, electricity, firewood or pellets. You get more in colder areas.",
    "who": "For income up to €16,000 (single) or €24,000 (married), plus €5,000 for each child.",
    "docs": [
     "Taxisnet codes",
     "Electricity supply number",
     "Invoices or receipts for gas, firewood or pellets",
     "IBAN registered on myAADE"
    ],
    "steps": [
     "Log in to myAADE and open the «myΘέρμανση» (myThermansi) app.",
     "Fill in the details of your home and the type of heating.",
     "Make the final submission before the deadline.",
     "Add your receipts as you buy fuel."
    ],
    "tip": "Already applied? For firewood and pellets you must enter the receipts by 29 April 2027.",
    "remind": "If you applied: last day to enter firewood and pellet receipts",
    "src": "TaxRevenue, based on decision A.1230/2026"
   },
   "sq": {
    "title": "Ndihma për Ngrohjen",
    "amount": "100–1.560 €",
    "amountNote": "sipas zonës dhe lëndës djegëse",
    "deadline": "Mbaroi më 4 dhjetor 2026",
    "what": "Ndihmë për të ngrohur shtëpinë në dimër me naftë, gaz, energji elektrike, dru ose pelet. Në zonat më të ftohta merrni më shumë.",
    "who": "Për të ardhura deri 16.000 € (beqarë) ose 24.000 € (të martuar), plus 5.000 € për çdo fëmijë.",
    "docs": [
     "Kodet Taxisnet",
     "Numri i lidhjes elektrike",
     "Fatura për gaz, dru ose pelet",
     "IBAN i deklaruar në myAADE"
    ],
    "steps": [
     "Hyni në myAADE dhe hapni aplikacionin «myΘέρμανση» (myThermansi).",
     "Plotësoni të dhënat e shtëpisë dhe llojin e ngrohjes.",
     "Bëni dërgimin përfundimtar brenda afatit.",
     "Shtoni faturat ndërsa blini lëndë djegëse."
    ],
    "tip": "Keni aplikuar tashmë? Për dru dhe pelet duhet t'i vendosni faturat deri më 29 prill 2027.",
    "remind": "Nëse keni aplikuar: dita e fundit për faturat e druve dhe peletit",
    "src": "TaxRevenue, sipas vendimit A.1230/2026"
   },
   "ru": {
    "title": "Пособие на отопление",
    "amount": "100–1 560 €",
    "amountNote": "зависит от района и топлива",
    "deadline": "Приём закончился 4 декабря 2026 года",
    "what": "Помощь, чтобы отапливать дом зимой: дизельным топливом, газом, электричеством, дровами или пеллетами. В холодных районах платят больше.",
    "who": "Для дохода до 16 000 € (не в браке) или 24 000 € (в браке) плюс 5 000 € на каждого ребёнка.",
    "docs": [
     "Коды Taxisnet",
     "Номер подключения электричества",
     "Счета или чеки на газ, дрова или пеллеты",
     "IBAN, указанный в myAADE"
    ],
    "steps": [
     "Войдите в myAADE и откройте приложение «myΘέρμανση» (myThermansi).",
     "Заполните данные о доме и виде отопления.",
     "Окончательно отправьте заявление в срок.",
     "Добавляйте чеки по мере покупки топлива."
    ],
    "tip": "Уже подали заявление? Чеки на дрова и пеллеты нужно внести до 29 апреля 2027 года.",
    "remind": "Если вы подали заявление: последний день для чеков на дрова и пеллеты",
    "src": "TaxRevenue, по решению A.1230/2026"
   }
  },
  {
   "id": "kot",
   "slug": "koinoniko-timologio-reymatos",
   "cat": "energy",
   "title": "Φθηνότερο Ρεύμα (Κοινωνικό Τιμολόγιο)",
   "amount": "Έκπτωση σε κάθε λογαριασμό",
   "status": "open",
   "deadline": "Όλο τον χρόνο, με ανανέωση κάθε καλοκαίρι",
   "what": "Πληρώνεις λιγότερα για το ρεύμα του σπιτιού όπου μένεις. Η έκπτωση φαίνεται απευθείας στον λογαριασμό σου.",
   "who": "Για εισόδημα έως 9.000 € (ένα άτομο), 13.500 € (ζευγάρι) ή 18.000 € (ζευγάρι με δύο παιδιά). Υπάρχει και όριο στο πόσο ρεύμα καις.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Αριθμός παροχής ρεύματος (τον γράφει ο λογαριασμός)",
    "Λογαριασμός ρεύματος στο όνομά σου ή του συζύγου σου",
    "Τελευταία φορολογική δήλωση"
   ],
   "steps": [
    "Πάρε έναν πρόσφατο λογαριασμό ρεύματος και βρες τον αριθμό παροχής.",
    "Μπες στη σελίδα της ΗΔΙΚΑ με κωδικούς Taxisnet.",
    "Δώσε την άδεια να ελεγχθούν τα στοιχεία σου.",
    "Γράψε τον αριθμό παροχής και υπόβαλε την αίτηση."
   ],
   "url": "https://www.idika.gr/kot",
   "src": [
    "Selectra, κριτήρια 2026",
    "https://selectra.gr/energeia/energeia-epidomata/kot"
   ],
   "rules": {
    "home": [
     "rent",
     "own"
    ],
    "cap": {
     "single": [
      9000,
      9000
     ],
     "married": [
      13500,
      13500
     ],
     "kids": [
      [
       13500,
       15750
      ],
      [
       15750,
       18000
      ],
      [
       18000,
       24750
      ],
      [
       24750,
       31500
      ]
     ]
    }
   },
   "en": {
    "title": "Cheaper Electricity (Social Tariff, KOT)",
    "amount": "Discount on every bill",
    "deadline": "All year round, renewed every summer",
    "what": "You pay less for electricity in the home you live in. The discount appears directly on your bill.",
    "who": "For income up to €9,000 (one person), €13,500 (couple) or €18,000 (couple with two children). There is also a limit on how much electricity you use.",
    "docs": [
     "Taxisnet codes",
     "Electricity supply number (shown on the bill)",
     "Electricity bill in your name or your spouse's name",
     "Latest tax return"
    ],
    "steps": [
     "Take a recent electricity bill and find the supply number.",
     "Go to the IDIKA page with Taxisnet codes.",
     "Give permission for your details to be checked.",
     "Enter the supply number and submit the application."
    ],
    "src": "Selectra, 2026 criteria"
   },
   "sq": {
    "title": "Energji më e Lirë (Tarifa Sociale, KOT)",
    "amount": "Zbritje në çdo faturë",
    "deadline": "Gjatë gjithë vitit, me rinovim çdo verë",
    "what": "Paguani më pak për energjinë elektrike të shtëpisë ku banoni. Zbritja duket drejtpërdrejt në faturë.",
    "who": "Për të ardhura deri 9.000 € (një person), 13.500 € (çift) ose 18.000 € (çift me dy fëmijë). Ka edhe kufi sa energji përdorni.",
    "docs": [
     "Kodet Taxisnet",
     "Numri i lidhjes elektrike (shkruhet në faturë)",
     "Fatura e energjisë në emrin tuaj ose të bashkëshortit",
     "Deklarata e fundit tatimore"
    ],
    "steps": [
     "Merrni një faturë të fundit dhe gjeni numrin e lidhjes.",
     "Hyni në faqen e IDIKA me kodet Taxisnet.",
     "Jepni lejen që të kontrollohen të dhënat tuaja.",
     "Shkruani numrin e lidhjes dhe dërgoni aplikimin."
    ],
    "src": "Selectra, kriteret e 2026"
   },
   "ru": {
    "title": "Дешевле за электричество (социальный тариф KOT)",
    "amount": "Скидка в каждом счёте",
    "deadline": "Круглый год, продление каждое лето",
    "what": "Вы меньше платите за электричество в доме, где живёте. Скидка видна прямо в счёте.",
    "who": "Для дохода до 9 000 € (один человек), 13 500 € (пара) или 18 000 € (пара с двумя детьми). Есть и ограничение на расход электричества.",
    "docs": [
     "Коды Taxisnet",
     "Номер подключения электричества (указан в счёте)",
     "Счёт за электричество на ваше имя или имя супруга",
     "Последняя налоговая декларация"
    ],
    "steps": [
     "Возьмите последний счёт за электричество и найдите номер подключения.",
     "Зайдите на страницу IDIKA с кодами Taxisnet.",
     "Разрешите проверку ваших данных.",
     "Введите номер подключения и отправьте заявление."
    ],
    "src": "Selectra, условия 2026 года"
   }
  },
  {
   "id": "eee",
   "slug": "elachisto-eggyimeno-eisodima",
   "cat": "income",
   "title": "Ελάχιστο Εγγυημένο Εισόδημα",
   "amount": "Έως 216 € τον μήνα",
   "amountNote": "για ένα άτομο, +108 € για κάθε ενήλικο και +54 € για κάθε παιδί",
   "status": "open",
   "deadline": "Όλο τον χρόνο",
   "what": "Μηνιαία βοήθεια για όσους έχουν πολύ μικρό ή καθόλου εισόδημα. Μαζί με τα χρήματα μπορεί να πάρεις βοήθεια για φάρμακα και για να βρεις δουλειά.",
   "who": "Για νοικοκυριά που ζουν με πολύ λίγα χρήματα. Μετράει τι έβγαλες τους τελευταίους έξι μήνες.",
   "docs": [
    "Κωδικοί Taxisnet",
    "ΑΜΚΑ για όλα τα άτομα του σπιτιού",
    "Μισθωτήριο ή λογαριασμός ρεύματος",
    "Κάρτα ανεργίας, αν δεν δουλεύεις",
    "IBAN"
   ],
   "steps": [
    "Πάτησε το μπλε κουμπί για να ανοίξει η σελίδα στο gov.gr.",
    "Συνδέσου με Taxisnet και δήλωσε ποιοι μένετε μαζί.",
    "Έλεγξε τα εισοδήματα που εμφανίζονται και υπόβαλε.",
    "Αν εγκριθείς, κάνε νέα αίτηση όταν λήξει η έγκριση."
   ],
   "tip": "Στο Κέντρο Κοινότητας του δήμου σου συμπληρώνουν την αίτηση μαζί σου, δωρεάν.",
   "url": "https://www.gov.gr/org/opeka/epidomata/elakhisto-egguemeno-eisodema",
   "src": [
    "TaxRevenue, ποσά Δεκεμβρίου 2026",
    "https://taxrevenue.gr/elaxisto-engyimeno-eisodima-dekemvrios-2026/"
   ],
   "rules": {
    "cap": {
     "single": [
      0,
      2600
     ],
     "married": [
      0,
      3900
     ],
     "kids": [
      [
       0,
       4536
      ],
      [
       0,
       5184
      ],
      [
       0,
       5832
      ],
      [
       0,
       8424
      ]
     ]
    }
   },
   "en": {
    "title": "Minimum Guaranteed Income",
    "amount": "Up to €216 a month",
    "amountNote": "for one person, +€108 for each adult and +€54 for each child",
    "deadline": "All year round",
    "what": "Monthly help for people with very little or no income. Along with the money you may get help with medicines and with finding a job.",
    "who": "For households living on very little money. What you earned in the last six months counts.",
    "docs": [
     "Taxisnet codes",
     "AMKA for everyone in the home",
     "Lease or electricity bill",
     "Unemployment card, if you don't work",
     "IBAN bank account number"
    ],
    "steps": [
     "Press the blue button to open the page on gov.gr.",
     "Log in with Taxisnet and declare who lives with you.",
     "Check the income shown and submit.",
     "If you are approved, apply again when the approval ends."
    ],
    "tip": "The Community Centre of your municipality fills in the application with you, for free.",
    "src": "TaxRevenue, December 2026 amounts"
   },
   "sq": {
    "title": "E Ardhura Minimale e Garantuar",
    "amount": "Deri 216 € në muaj",
    "amountNote": "për një person, +108 € për çdo të rritur dhe +54 € për çdo fëmijë",
    "deadline": "Gjatë gjithë vitit",
    "what": "Ndihmë mujore për ata që kanë shumë pak ose aspak të ardhura. Bashkë me paratë mund të merrni ndihmë për ilaçe dhe për të gjetur punë.",
    "who": "Për familje që jetojnë me shumë pak para. Llogaritet çfarë keni fituar gjashtë muajt e fundit.",
    "docs": [
     "Kodet Taxisnet",
     "AMKA për të gjithë personat e shtëpisë",
     "Kontratë qiraje ose faturë drite",
     "Karta e papunësisë, nëse nuk punoni",
     "Numri i llogarisë bankare (IBAN)"
    ],
    "steps": [
     "Shtypni butonin blu për të hapur faqen në gov.gr.",
     "Hyni me Taxisnet dhe deklaroni kush jeton me ju.",
     "Kontrolloni të ardhurat që shfaqen dhe dërgoni aplikimin.",
     "Nëse miratoheni, aplikoni përsëri kur të mbarojë miratimi."
    ],
    "tip": "Në Qendrën e Komunitetit të bashkisë e plotësojnë aplikimin bashkë me ju, falas.",
    "src": "TaxRevenue, shumat e dhjetorit 2026"
   },
   "ru": {
    "title": "Минимальный гарантированный доход",
    "amount": "До 216 € в месяц",
    "amountNote": "на одного человека, +108 € на каждого взрослого и +54 € на каждого ребёнка",
    "deadline": "Круглый год",
    "what": "Ежемесячная помощь для тех, у кого очень маленький доход или его нет совсем. Кроме денег, вам могут помочь с лекарствами и поиском работы.",
    "who": "Для семей, которые живут на очень небольшие деньги. Учитывается то, что вы заработали за последние шесть месяцев.",
    "docs": [
     "Коды Taxisnet",
     "AMKA всех, кто живёт в доме",
     "Договор аренды или счёт за электричество",
     "Карта безработного, если вы не работаете",
     "Номер банковского счёта (IBAN)"
    ],
    "steps": [
     "Нажмите синюю кнопку, чтобы открыть страницу на gov.gr.",
     "Войдите с Taxisnet и укажите, кто живёт вместе с вами.",
     "Проверьте показанные доходы и отправьте заявление.",
     "Если вам одобрили, подайте снова, когда срок закончится."
    ],
    "tip": "В Общественном центре вашего муниципалитета бесплатно заполнят заявление вместе с вами.",
    "src": "TaxRevenue, суммы декабря 2026 года"
   }
  },
  {
   "id": "syntaxi400",
   "slug": "enischysi-syntaxiouchon",
   "cat": "income",
   "title": "Ετήσια Ενίσχυση Συνταξιούχων",
   "amount": "400 €",
   "amountNote": "μία φορά τον χρόνο",
   "status": "auto",
   "deadline": "Κάθε Νοέμβριο",
   "what": "Χρήματα που μπαίνουν κάθε Νοέμβριο στους συνταξιούχους, χωρίς να κάνουν αίτηση. Μπαίνουν στον ίδιο λογαριασμό με τη σύνταξη.",
   "who": "Για συνταξιούχους που έχουν κλείσει τα 65 έως το τέλος της προηγούμενης χρονιάς, χωρίς όριο εισοδήματος. Παίρνουν επίσης άτομα με αναπηρία, ανασφάλιστοι υπερήλικες και όσοι είναι πάνω από 60 και έχουν μόνο σύνταξη χηρείας.",
   "docs": [
    "Δεν χρειάζονται δικαιολογητικά",
    "Έλεγξε μόνο ότι ο λογαριασμός όπου παίρνεις τη σύνταξη ισχύει"
   ],
   "steps": [
    "Δες τον τραπεζικό σου λογαριασμό στο τέλος Νοεμβρίου.",
    "Αν δεν μπήκαν τα χρήματα, τηλεφώνησε στον ΕΦΚΑ στο 1555.",
    "Έχε μαζί σου τον ΑΜΚΑ σου."
   ],
   "tip": "Κανείς δεν θα σου τηλεφωνήσει για να ζητήσει κωδικούς. Αν συμβεί, κλείσε το τηλέφωνο.",
   "url": "https://www.efka.gov.gr",
   "src": [
    "Οδηγός του Πολίτη",
    "https://www.odigostoupoliti.eu/pote-plironetai-epidoma-400-evro-se-syntaksiouchous-amea-anasfalistous-yperilikes-kai-poioi-eksairountai/amp/"
   ],
   "rules": {
    "age": [
     "65+"
    ],
    "work": [
     "pensioner"
    ]
   },
   "en": {
    "title": "Yearly Support for Pensioners",
    "amount": "€400",
    "amountNote": "once a year",
    "deadline": "Every November",
    "what": "Money paid to pensioners every November without applying. It goes into the same account as the pension.",
    "who": "For pensioners who turned 65 by the end of the previous year, with no income limit. People with disabilities, uninsured elderly people and people over 60 who only have a widow's pension get it too.",
    "docs": [
     "No documents needed",
     "Just check that the account where you receive your pension is active"
    ],
    "steps": [
     "Look at your bank account at the end of November.",
     "If the money has not arrived, call EFKA on 1555.",
     "Have your AMKA with you."
    ],
    "tip": "Nobody will call you to ask for passwords. If it happens, hang up.",
    "src": "Odigos tou Politi (citizen's guide)"
   },
   "sq": {
    "title": "Ndihma Vjetore për Pensionistët",
    "amount": "400 €",
    "amountNote": "një herë në vit",
    "deadline": "Çdo nëntor",
    "what": "Para që u jepen pensionistëve çdo nëntor, pa aplikim. Hyjnë në të njëjtën llogari me pensionin.",
    "who": "Për pensionistë që kanë mbushur 65 vjeç deri në fund të vitit të kaluar, pa kufi të ardhurash. E marrin edhe personat me aftësi të kufizuara, të moshuarit e pasiguruar dhe ata mbi 60 vjeç që kanë vetëm pension vejanie.",
    "docs": [
     "Nuk duhen dokumente",
     "Kontrolloni vetëm që llogaria ku merrni pensionin të jetë aktive"
    ],
    "steps": [
     "Shihni llogarinë tuaj bankare në fund të nëntorit.",
     "Nëse nuk kanë hyrë paratë, telefononi EFKA në 1555.",
     "Kini me vete AMKA-në tuaj."
    ],
    "tip": "Askush nuk do t'ju telefonojë për të kërkuar fjalëkalime. Nëse ndodh, mbylleni telefonin.",
    "src": "Odigos tou Politi (udhëzues për qytetarët)"
   },
   "ru": {
    "title": "Ежегодная выплата пенсионерам",
    "amount": "400 €",
    "amountNote": "один раз в год",
    "deadline": "Каждый ноябрь",
    "what": "Деньги, которые пенсионеры получают каждый ноябрь без заявления. Они приходят на тот же счёт, что и пенсия.",
    "who": "Для пенсионеров, которым исполнилось 65 лет к концу прошлого года, без ограничения дохода. Её получают и люди с инвалидностью, пожилые люди без страхового стажа и те, кому больше 60 и у кого есть только пенсия по потере супруга.",
    "docs": [
     "Документы не нужны",
     "Проверьте только, что счёт, на который приходит пенсия, действует"
    ],
    "steps": [
     "Проверьте свой банковский счёт в конце ноября.",
     "Если деньги не пришли, позвоните в EFKA по номеру 1555.",
     "Держите под рукой свой AMKA."
    ],
    "tip": "Никто не будет звонить вам и спрашивать пароли. Если это случится, положите трубку.",
    "src": "Odigos tou Politi (справочник для граждан)"
   }
  },
  {
   "id": "mitrotita",
   "slug": "epidoma-mitrotitas-misthotes",
   "cat": "family",
   "title": "Επίδομα Μητρότητας για Εργαζόμενες",
   "amount": "920 € τον μήνα",
   "amountNote": "για έως 9 μήνες",
   "status": "open",
   "deadline": "Έως 60 ημέρες μετά τη λήξη της άδειας λοχείας",
   "what": "Όταν τελειώσει η άδεια της γέννας, μπορείς να μείνεις με το μωρό έως 9 μήνες ακόμη και να πληρώνεσαι από τη ΔΥΠΑ. Το ποσό είναι ίσο με τον κατώτατο μισθό.",
   "who": "Για μητέρες που δουλεύουν ως μισθωτές στον ιδιωτικό τομέα και είναι ασφαλισμένες στον ΕΦΚΑ.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Απόφαση του ΕΦΚΑ για το επίδομα κυοφορίας και λοχείας",
    "Στοιχεία του εργοδότη σου",
    "IBAN στο όνομά σου"
   ],
   "steps": [
    "Πάρε πρώτα το επίδομα κυοφορίας και λοχείας από τον ΕΦΚΑ.",
    "Πες στον εργοδότη σου ότι θα πάρεις την ειδική άδεια μητρότητας.",
    "Πάτησε το μπλε κουμπί και κάνε την αίτηση στο gov.gr.",
    "Κάν' το μέσα στην προθεσμία, γιατί μετά χάνεις το δικαίωμα."
   ],
   "tip": "Μπορείς να δώσεις έως 7 από τους μήνες στον πατέρα, αν δουλεύει κι εκείνος ως μισθωτός.",
   "url": "https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/eidike-adeia-prostasias-metrotetas",
   "src": [
    "Μίτος, Εθνικό Μητρώο Διαδικασιών",
    "https://mitos.gov.gr/index.php/ΔΔ:Ειδική_Παροχή_Προστασίας_Μητρότητας"
   ],
   "rules": {
    "extra": [
     "baby"
    ],
    "work": [
     "employee"
    ]
   },
   "en": {
    "title": "Maternity Benefit for Employees",
    "amount": "€920 a month",
    "amountNote": "for up to 9 months",
    "deadline": "Up to 60 days after postnatal leave ends",
    "what": "When your birth leave ends, you can stay with your baby for up to 9 more months and be paid by DYPA. The amount equals the minimum wage.",
    "who": "For mothers who work as employees in the private sector and are insured with EFKA.",
    "docs": [
     "Taxisnet codes",
     "EFKA decision for the pregnancy and maternity allowance",
     "Your employer's details",
     "IBAN bank account number in your name"
    ],
    "steps": [
     "First get the pregnancy and maternity allowance from EFKA.",
     "Tell your employer you will take the special maternity leave.",
     "Press the blue button and apply on gov.gr.",
     "Do it before the deadline, or you lose the right to it."
    ],
    "tip": "You can give up to 7 of the months to the father, if he also works as an employee.",
    "src": "Mitos, National Registry of Procedures"
   },
   "sq": {
    "title": "Ndihma e Lehonisë për të Punësuarat",
    "amount": "920 € në muaj",
    "amountNote": "deri 9 muaj",
    "deadline": "Deri 60 ditë pas mbarimit të lejes së lindjes",
    "what": "Kur mbaron leja e lindjes, mund të rrini me foshnjën deri 9 muaj të tjerë dhe të paguheni nga DYPA. Shuma është sa paga minimale.",
    "who": "Për nëna që punojnë si të punësuara në sektorin privat dhe janë të siguruara në EFKA.",
    "docs": [
     "Kodet Taxisnet",
     "Vendimi i EFKA për ndihmën e shtatzënisë dhe lindjes",
     "Të dhënat e punëdhënësit",
     "Numri i llogarisë bankare (IBAN) në emrin tuaj"
    ],
    "steps": [
     "Merrni në fillim ndihmën e shtatzënisë dhe lindjes nga EFKA.",
     "Njoftoni punëdhënësin se do të merrni lejen e posaçme të mëmësisë.",
     "Shtypni butonin blu dhe aplikoni në gov.gr.",
     "Bëjeni brenda afatit, sepse pastaj e humbni të drejtën."
    ],
    "tip": "Mund t'i jepni babait deri 7 nga muajt, nëse edhe ai punon si i punësuar.",
    "src": "Mitos, Regjistri Kombëtar i Procedurave"
   },
   "ru": {
    "title": "Пособие по материнству для работающих по найму",
    "amount": "920 € в месяц",
    "amountNote": "до 9 месяцев",
    "deadline": "До 60 дней после окончания послеродового отпуска",
    "what": "Когда закончится отпуск по родам, вы можете провести с ребёнком ещё до 9 месяцев и получать деньги от DYPA. Сумма равна минимальной зарплате.",
    "who": "Для матерей, которые работают по найму в частном секторе и застрахованы в EFKA.",
    "docs": [
     "Коды Taxisnet",
     "Решение EFKA о пособии по беременности и родам",
     "Данные вашего работодателя",
     "Номер банковского счёта (IBAN) на ваше имя"
    ],
    "steps": [
     "Сначала получите пособие по беременности и родам от EFKA.",
     "Сообщите работодателю, что берёте специальный отпуск по материнству.",
     "Нажмите синюю кнопку и подайте заявление на gov.gr.",
     "Сделайте это в срок, иначе вы потеряете право."
    ],
    "tip": "Вы можете передать отцу до 7 из этих месяцев, если он тоже работает по найму.",
    "src": "Mitos, Национальный реестр процедур"
   }
  },
  {
   "id": "mitrotita-e",
   "slug": "epidoma-mitrotitas-eleftheres-epaggelmaties",
   "cat": "family",
   "title": "Επίδομα Μητρότητας για Ελεύθερες Επαγγελματίες",
   "amount": "920 € τον μήνα",
   "amountNote": "για 9 μήνες",
   "status": "open",
   "deadline": "Έως 2 μήνες αφού πληρωθείς το επίδομα λοχείας",
   "what": "Χρήματα κάθε μήνα μετά τη γέννα, ακόμη κι αν έχεις δική σου δουλειά. Το ποσό είναι ίσο με τον κατώτατο μισθό και το πληρώνει η ΔΥΠΑ.",
   "who": "Για ελεύθερες επαγγελματίες, αυτοαπασχολούμενες και αγρότισσες που δεν χρωστούν εισφορές στον ΕΦΚΑ, ή τις έχουν ρυθμίσει.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Ασφαλιστική ενημερότητα από τον ΕΦΚΑ",
    "Απόφαση του ΕΦΚΑ για το επίδομα κυοφορίας και λοχείας",
    "IBAN στο όνομά σου"
   ],
   "steps": [
    "Πάρε πρώτα το επίδομα κυοφορίας και λοχείας από τον ΕΦΚΑ.",
    "Έλεγξε ότι δεν έχεις απλήρωτες εισφορές.",
    "Πάτησε το μπλε κουμπί και κάνε την αίτηση στο gov.gr.",
    "Μείνε ασφαλιστικά ενήμερη και τους 9 μήνες."
   ],
   "url": "https://www.gov.gr/org/dypa/apozemioseis-kai-parokhes/eidike-parokhe-prostasias-tes-metrotetas-gia-eleutheres-epaggelmaties-autoapaskholoumenes-kai-agrotisses",
   "src": [
    "CNN Greece, ανακοίνωση ΔΥΠΑ",
    "https://www.cnn.gr/oikonomia/chrima/story/415399/epidoma-mitrotitas-anoikse-i-platforma-poies-miteres-dikaioyntai-anadromika"
   ],
   "rules": {
    "extra": [
     "baby"
    ],
    "work": [
     "freelancer"
    ]
   },
   "en": {
    "title": "Maternity Benefit for Self-employed Women",
    "amount": "€920 a month",
    "amountNote": "for 9 months",
    "deadline": "Up to 2 months after your maternity allowance is paid",
    "what": "Money every month after the birth, even if you run your own business. The amount equals the minimum wage and is paid by DYPA.",
    "who": "For self-employed women, freelancers and women farmers who owe no contributions to EFKA, or have an arrangement to pay them.",
    "docs": [
     "Taxisnet codes",
     "Proof from EFKA that your contributions are paid",
     "EFKA decision for the pregnancy and maternity allowance",
     "IBAN bank account number in your name"
    ],
    "steps": [
     "First get the pregnancy and maternity allowance from EFKA.",
     "Check that you have no unpaid contributions.",
     "Press the blue button and apply on gov.gr.",
     "Keep your contributions paid for all 9 months."
    ],
    "src": "CNN Greece, DYPA announcement"
   },
   "sq": {
    "title": "Ndihma e Lehonisë për të Vetëpunësuarat",
    "amount": "920 € në muaj",
    "amountNote": "për 9 muaj",
    "deadline": "Deri 2 muaj pasi të paguhet ndihma e lindjes",
    "what": "Para çdo muaj pas lindjes, edhe nëse keni punën tuaj. Shuma është sa paga minimale dhe e paguan DYPA.",
    "who": "Për gra të vetëpunësuara, profesioniste të lira dhe bujke që nuk u detyrohen kontribute EFKA-s, ose i kanë rregulluar me këste.",
    "docs": [
     "Kodet Taxisnet",
     "Vërtetim nga EFKA se kontributet janë të paguara",
     "Vendimi i EFKA për ndihmën e shtatzënisë dhe lindjes",
     "Numri i llogarisë bankare (IBAN) në emrin tuaj"
    ],
    "steps": [
     "Merrni në fillim ndihmën e shtatzënisë dhe lindjes nga EFKA.",
     "Kontrolloni që të mos keni kontribute të papaguara.",
     "Shtypni butonin blu dhe aplikoni në gov.gr.",
     "Mbani kontributet të paguara gjatë gjithë 9 muajve."
    ],
    "src": "CNN Greece, njoftim i DYPA"
   },
   "ru": {
    "title": "Пособие по материнству для работающих на себя",
    "amount": "920 € в месяц",
    "amountNote": "9 месяцев",
    "deadline": "До 2 месяцев после выплаты пособия по родам",
    "what": "Деньги каждый месяц после родов, даже если у вас своё дело. Сумма равна минимальной зарплате, платит DYPA.",
    "who": "Для женщин, которые работают на себя, и для женщин-фермеров, у которых нет долгов по взносам в EFKA или есть рассрочка.",
    "docs": [
     "Коды Taxisnet",
     "Справка EFKA об уплате взносов",
     "Решение EFKA о пособии по беременности и родам",
     "Номер банковского счёта (IBAN) на ваше имя"
    ],
    "steps": [
     "Сначала получите пособие по беременности и родам от EFKA.",
     "Проверьте, нет ли у вас неоплаченных взносов.",
     "Нажмите синюю кнопку и подайте заявление на gov.gr.",
     "Платите взносы вовремя все 9 месяцев."
    ],
    "src": "CNN Greece, объявление DYPA"
   }
  },
  {
   "id": "paidikoi",
   "slug": "voucher-paidikou-stathmou",
   "remind": [
    "2027-07-01",
    "Δες αν άνοιξαν οι αιτήσεις"
   ],
   "cat": "family",
   "title": "Voucher Παιδικού Σταθμού",
   "amount": "2.396–3.563 € τον χρόνο",
   "amountNote": "πληρώνονται στον σταθμό",
   "status": "closed",
   "deadline": "Νέες αιτήσεις συνήθως τον Ιούλιο",
   "what": "Το κράτος πληρώνει τον παιδικό σταθμό για το μωρό ή το νήπιό σου. Εσύ διαλέγεις σταθμό από τη λίστα του προγράμματος.",
   "who": "Για παιδιά από 2 μηνών έως 4 ετών. Με έως δύο παιδιά, το εισόδημα πρέπει να είναι έως 37.000 €. Με τρία ή περισσότερα δεν υπάρχει όριο για το μειωμένο ποσό.",
   "docs": [
    "Κωδικοί Taxisnet",
    "Φορολογική δήλωση και των δύο γονέων",
    "ΑΜΚΑ του παιδιού",
    "Βεβαίωση αναπηρίας, αν υπάρχει"
   ],
   "steps": [
    "Από τον Ιούνιο, βλέπε στο eetaa.gr αν άνοιξαν οι αιτήσεις.",
    "Κάνε την αίτηση στις ημέρες που αντιστοιχούν στο ΑΦΜ σου.",
    "Περίμενε τα αποτελέσματα και κράτα τον κωδικό σου.",
    "Κάνε εγγραφή σε σταθμό που συμμετέχει."
   ],
   "tip": "Για μεγαλύτερα παιδιά υπάρχει παρόμοιο voucher για κέντρα δημιουργικής απασχόλησης (ΚΔΑΠ).",
   "url": "https://www.eetaa.gr",
   "phases": [
    [
     "2027-06-30",
     "closed"
    ]
   ],
   "src": [
    "ESPA Epidotoumena, Β΄ πρόσκληση 2026-2027",
    "https://espa-epidotoumena.gr/paidikoi-stathmoi-vouchers-2026-2027-nea-eisodimatika-oria/"
   ],
   "rules": {
    "extra": [
     "toddler"
    ],
    "cap": {
     "kids": [
      [
       37000,
       37000
      ],
      [
       37000,
       37000
      ],
      [
       1000000000,
       1000000000
      ],
      [
       1000000000,
       1000000000
      ]
     ]
    }
   },
   "en": {
    "title": "Nursery Voucher",
    "amount": "€2,396–3,563 a year",
    "amountNote": "paid to the nursery",
    "deadline": "New applications usually in July",
    "what": "The State pays the nursery for your baby or toddler. You choose a nursery from the programme's list.",
    "who": "For children from 2 months to 4 years old. With up to two children, income must be up to €37,000. With three or more there is no limit for the reduced amount.",
    "docs": [
     "Taxisnet codes",
     "Both parents' tax return",
     "The child's AMKA",
     "Disability certificate, if there is one"
    ],
    "steps": [
     "From June, check eetaa.gr to see if applications are open.",
     "Apply on the days that match your tax number (AFM).",
     "Wait for the results and keep your code.",
     "Enrol at a nursery that takes part."
    ],
    "tip": "For older children there is a similar voucher for after-school creative centres (KDAP).",
    "remind": "Check if applications are open",
    "src": "ESPA Epidotoumena, 2nd call 2026-2027"
   },
   "sq": {
    "title": "Voucher për Çerdhe",
    "amount": "2.396–3.563 € në vit",
    "amountNote": "i paguhen çerdhes",
    "deadline": "Aplikime të reja zakonisht në korrik",
    "what": "Shteti paguan çerdhen për foshnjën ose fëmijën tuaj të vogël. Ju zgjidhni çerdhen nga lista e programit.",
    "who": "Për fëmijë nga 2 muajsh deri 4 vjeç. Me deri dy fëmijë, të ardhurat duhet të jenë deri 37.000 €. Me tre ose më shumë nuk ka kufi për shumën e reduktuar.",
    "docs": [
     "Kodet Taxisnet",
     "Deklarata tatimore e të dy prindërve",
     "AMKA e fëmijës",
     "Vërtetim i aftësisë së kufizuar, nëse ka"
    ],
    "steps": [
     "Nga qershori, shihni në eetaa.gr nëse u hapën aplikimet.",
     "Aplikoni në ditët që i përgjigjen AFM-së suaj.",
     "Prisni rezultatet dhe mbani kodin tuaj.",
     "Regjistroni fëmijën në një çerdhe që merr pjesë."
    ],
    "tip": "Për fëmijë më të rritur ka një voucher të ngjashëm për qendra aktivitetesh pas shkolle (KDAP).",
    "remind": "Shihni nëse u hapën aplikimet",
    "src": "ESPA Epidotoumena, thirrja e 2-të 2026-2027"
   },
   "ru": {
    "title": "Ваучер на ясли и детский сад",
    "amount": "2 396–3 563 € в год",
    "amountNote": "платят детскому саду",
    "deadline": "Новые заявления обычно в июле",
    "what": "Государство платит за ясли или детский сад для вашего малыша. Вы выбираете сад из списка программы.",
    "who": "Для детей от 2 месяцев до 4 лет. Если детей не больше двух, доход должен быть до 37 000 €. Если трое или больше, для уменьшенной суммы ограничения нет.",
    "docs": [
     "Коды Taxisnet",
     "Налоговая декларация обоих родителей",
     "AMKA ребёнка",
     "Справка об инвалидности, если есть"
    ],
    "steps": [
     "С июня проверяйте на eetaa.gr, открыт ли приём.",
     "Подайте заявление в дни, которые соответствуют вашему AFM.",
     "Дождитесь результатов и сохраните свой код.",
     "Запишите ребёнка в сад, который участвует в программе."
    ],
    "tip": "Для детей постарше есть похожий ваучер на центры творческих занятий (KDAP).",
    "remind": "Проверьте, открыт ли приём заявлений",
    "src": "ESPA Epidotoumena, 2-й приём 2026-2027"
   }
  },
  {
   "id": "makroxronia",
   "slug": "epidoma-makrochronia-anergon",
   "cat": "work",
   "title": "Επίδομα Μακροχρόνια Ανέργων",
   "amount": "200 € τον μήνα",
   "amountNote": "για έως 12 μήνες",
   "status": "open",
   "deadline": "Έως 2 μήνες αφού τελειώσει το επίδομα ανεργίας",
   "what": "Συνέχεια της βοήθειας για όσους πήραν επίδομα ανεργίας 12 μήνες και δεν βρήκαν ακόμη δουλειά. Σταματά αν πιάσεις δουλειά.",
   "who": "Για ανέργους από 20 έως 66 ετών με οικογενειακό εισόδημα έως 10.000 €, και 586 € παραπάνω για κάθε ανήλικο παιδί.",
   "note": "Μόνο αν πήρες ήδη 12 μήνες επίδομα ανεργίας",
   "docs": [
    "Κωδικοί Taxisnet",
    "Κάρτα ανεργίας σε ισχύ",
    "Τελευταίο εκκαθαριστικό της εφορίας",
    "Πιστοποιητικό οικογενειακής κατάστασης, αν έχεις παιδιά",
    "IBAN"
   ],
   "steps": [
    "Κράτα την κάρτα ανεργίας ενεργή χωρίς διακοπή.",
    "Μόλις τελειώσουν οι 12 μήνες, πάτησε το μπλε κουμπί.",
    "Συνδέσου με Taxisnet και υπόβαλε την αίτηση.",
    "Μην αργήσεις, γιατί μετά τους 2 μήνες χάνεται το δικαίωμα."
   ],
   "url": "https://www.gov.gr/el/services/1001273/epidoma-makrokhronion-anergon",
   "src": [
    "gov.gr και ΚΕΠΕΑ/ΓΣΕΕ",
    "https://www.kepea.gr/article.php?id=2244"
   ],
   "rules": {
    "work": [
     "unemployed"
    ],
    "cap": {
     "single": [
      10000,
      10000
     ],
     "married": [
      10000,
      10000
     ],
     "kids": [
      [
       10586,
       10586
      ],
      [
       11172,
       11172
      ],
      [
       11758,
       11758
      ],
      [
       12344,
       14102
      ]
     ]
    }
   },
   "en": {
    "title": "Long-term Unemployment Benefit",
    "amount": "€200 a month",
    "amountNote": "for up to 12 months",
    "deadline": "Up to 2 months after unemployment benefit ends",
    "note": "Only if you already got 12 months of unemployment benefit",
    "what": "Further help for people who received unemployment benefit for 12 months and still have no job. It stops if you start working.",
    "who": "For unemployed people aged 20 to 66 with a family income of up to €10,000, plus €586 for each child under 18.",
    "docs": [
     "Taxisnet codes",
     "Valid unemployment card",
     "Latest tax statement",
     "Family status certificate, if you have children",
     "IBAN bank account number"
    ],
    "steps": [
     "Keep your unemployment card active without a break.",
     "As soon as the 12 months end, press the blue button.",
     "Log in with Taxisnet and submit the application.",
     "Don't delay: after 2 months you lose the right to it."
    ],
    "src": "gov.gr and KEPEA/GSEE"
   },
   "sq": {
    "title": "Ndihma për të Papunët Afatgjatë",
    "amount": "200 € në muaj",
    "amountNote": "deri 12 muaj",
    "deadline": "Deri 2 muaj pas mbarimit të ndihmës së papunësisë",
    "note": "Vetëm nëse keni marrë tashmë 12 muaj ndihmë papunësie",
    "what": "Vazhdim i ndihmës për ata që morën ndihmë papunësie 12 muaj dhe ende nuk kanë gjetur punë. Ndalet nëse filloni punë.",
    "who": "Për të papunë 20 deri 66 vjeç me të ardhura familjare deri 10.000 €, plus 586 € për çdo fëmijë nën 18 vjeç.",
    "docs": [
     "Kodet Taxisnet",
     "Kartë papunësie në fuqi",
     "Dokumenti i fundit i tatimeve (ekkatharistiko)",
     "Certifikatë familjare, nëse keni fëmijë",
     "Numri i llogarisë bankare (IBAN)"
    ],
    "steps": [
     "Mbajeni kartën e papunësisë aktive pa ndërprerje.",
     "Sapo të mbarojnë 12 muajt, shtypni butonin blu.",
     "Hyni me Taxisnet dhe dërgoni aplikimin.",
     "Mos vononi, sepse pas 2 muajsh e humbni të drejtën."
    ],
    "src": "gov.gr dhe KEPEA/GSEE"
   },
   "ru": {
    "title": "Пособие для длительно безработных",
    "amount": "200 € в месяц",
    "amountNote": "до 12 месяцев",
    "deadline": "До 2 месяцев после окончания пособия по безработице",
    "note": "Только если вы уже получали пособие по безработице 12 месяцев",
    "what": "Продолжение помощи для тех, кто 12 месяцев получал пособие по безработице и ещё не нашёл работу. Выплаты прекращаются, если вы начнёте работать.",
    "who": "Для безработных от 20 до 66 лет с семейным доходом до 10 000 € плюс 586 € на каждого ребёнка до 18 лет.",
    "docs": [
     "Коды Taxisnet",
     "Действующая карта безработного",
     "Последний налоговый расчёт (ekkatharistiko)",
     "Справка о составе семьи, если у вас есть дети",
     "Номер банковского счёта (IBAN)"
    ],
    "steps": [
     "Продлевайте карту безработного без перерыва.",
     "Как только закончатся 12 месяцев, нажмите синюю кнопку.",
     "Войдите с Taxisnet и отправьте заявление.",
     "Не откладывайте: через 2 месяца право теряется."
    ],
    "src": "gov.gr и KEPEA/GSEE"
   }
  },
  {
   "id": "anapiria",
   "slug": "anapirika-epidomata",
   "cat": "disability",
   "title": "Αναπηρικά Επιδόματα",
   "amount": "Από 338 € τον μήνα",
   "amountNote": "ανάλογα με την πάθηση",
   "status": "open",
   "deadline": "Όλο τον χρόνο",
   "what": "Μηνιαία βοήθεια για άτομα με σοβαρή αναπηρία, μικρά ή μεγάλα. Στις περισσότερες περιπτώσεις δεν παίζει ρόλο το εισόδημα.",
   "who": "Για αναπηρία 67% και πάνω. Για διαβήτη τύπου 1 αρκεί το 50%, ενώ για νεφρική ανεπάρκεια τελικού σταδίου χρειάζεται 80%. Συνήθως δεν δίνεται αν δουλεύεις με ασφάλιση, αν παίρνεις σύνταξη ή αν παίρνεις ήδη παρόμοια παροχή.",
   "docs": [
    "Απόφαση ΚΕΠΑ για το ποσοστό αναπηρίας",
    "Ταυτότητα ή διαβατήριο",
    "ΑΜΚΑ και ΑΦΜ",
    "IBAN"
   ],
   "steps": [
    "Αν δεν έχεις ποσοστό αναπηρίας, κάνε πρώτα αίτηση στο ΚΕΠΑ, από το epan.gov.gr ή στο ΚΕΠ.",
    "Κλείσε ραντεβού στο Κέντρο Κοινότητας του δήμου σου.",
    "Πήγαινε με την απόφαση του ΚΕΠΑ. Η αίτηση γίνεται εκεί μαζί με τον υπάλληλο.",
    "Κράτα τον αριθμό της αίτησης. Η απάντηση μπορεί να πάρει μήνες."
   ],
   "tip": "Τα ποσά αυξάνονται κάθε χρόνο από την 1η Ιανουαρίου 2027, μαζί με τις συντάξεις. Όσοι παίρνουν αναπηρικό επίδομα, παίρνουν και 400 € κάθε Νοέμβριο χωρίς αίτηση.",
   "infoOnly": true,
   "url": "https://mitos.gov.gr/index.php/ΔΔ:Χορήγηση_οικονομικής_ενίσχυσης_ατόμων_με_βαριά_αναπηρία",
   "src": [
    "ΟΠΕΚΑ, βαριά αναπηρία",
    "https://opeka.gov.gr/atoma-me-anapiria/anapirika-epidomata/programmata-oikonomikis-enischysis-atomon-me-varia-anapiria/"
   ],
   "rules": {
    "extra": [
     "disability"
    ]
   },
   "en": {
    "title": "Disability Benefits",
    "amount": "From €338 a month",
    "amountNote": "depending on the condition",
    "deadline": "All year round",
    "what": "Monthly help for people of any age with a serious disability. In most cases income does not matter.",
    "who": "For a disability of 67% or more. For type 1 diabetes 50% is enough, while end-stage kidney failure needs 80%. It is usually not paid if you have an insured job, get a pension or already receive a similar benefit.",
    "docs": [
     "KEPA decision with your disability percentage",
     "ID card or passport",
     "AMKA and AFM (tax number)",
     "IBAN bank account number"
    ],
    "steps": [
     "If you don't have a disability percentage, first apply to KEPA through epan.gov.gr or at a KEP.",
     "Book an appointment at the Community Centre of your municipality.",
     "Take the KEPA decision with you. You apply there, together with the staff.",
     "Keep the application number. The answer may take months."
    ],
    "tip": "The amounts go up every year from 1 January 2027, together with pensions. People who get a disability benefit also get €400 every November without applying.",
    "src": "OPEKA, severe disability"
   },
   "sq": {
    "title": "Ndihmat për Aftësi të Kufizuar",
    "amount": "Nga 338 € në muaj",
    "amountNote": "sipas gjendjes shëndetësore",
    "deadline": "Gjatë gjithë vitit",
    "what": "Ndihmë mujore për persona të çdo moshe me aftësi të kufizuar të rëndë. Në shumicën e rasteve të ardhurat nuk kanë rëndësi.",
    "who": "Për aftësi të kufizuar 67% e lart. Për diabetin e tipit 1 mjafton 50%, ndërsa për pamjaftueshmëri të veshkave në fazën e fundit duhet 80%. Zakonisht nuk jepet nëse punoni me sigurime, merrni pension ose merrni tashmë një ndihmë të ngjashme.",
    "docs": [
     "Vendimi i KEPA për përqindjen e aftësisë së kufizuar",
     "Letërnjoftim ose pasaportë",
     "AMKA dhe AFM",
     "Numri i llogarisë bankare (IBAN)"
    ],
    "steps": [
     "Nëse nuk keni përqindje, aplikoni në fillim në KEPA, nga epan.gov.gr ose në KEP.",
     "Lini takim në Qendrën e Komunitetit të bashkisë.",
     "Shkoni me vendimin e KEPA. Aplikimi bëhet aty, bashkë me punonjësin.",
     "Mbani numrin e aplikimit. Përgjigjja mund të zgjasë muaj."
    ],
    "tip": "Shumat rriten çdo vit nga 1 janari 2027, bashkë me pensionet. Kush merr ndihmë për aftësi të kufizuar, merr edhe 400 € çdo nëntor pa aplikim.",
    "src": "OPEKA, aftësi e kufizuar e rëndë"
   },
   "ru": {
    "title": "Пособия по инвалидности",
    "amount": "От 338 € в месяц",
    "amountNote": "зависит от заболевания",
    "deadline": "Круглый год",
    "what": "Ежемесячная помощь людям любого возраста с тяжёлой инвалидностью. В большинстве случаев доход не важен.",
    "who": "При инвалидности 67% и выше. При диабете 1 типа достаточно 50%, а при почечной недостаточности последней стадии нужно 80%. Обычно не платят, если вы работаете со страховкой, получаете пенсию или уже получаете похожую выплату.",
    "docs": [
     "Решение KEPA с процентом инвалидности",
     "Удостоверение личности или паспорт",
     "AMKA и AFM",
     "Номер банковского счёта (IBAN)"
    ],
    "steps": [
     "Если процент инвалидности не установлен, сначала подайте заявление в KEPA на epan.gov.gr или в KEP.",
     "Запишитесь на приём в Общественный центр вашего муниципалитета.",
     "Возьмите с собой решение KEPA. Заявление подают там вместе с сотрудником.",
     "Сохраните номер заявления. Ответ может занять месяцы."
    ],
    "tip": "С 1 января 2027 года суммы растут каждый год вместе с пенсиями. Получатели пособия по инвалидности получают ещё 400 € каждый ноябрь без заявления.",
    "src": "OPEKA, тяжёлая инвалидность"
   }
  },
  {
   "id": "anasfalistoi",
   "slug": "syntaxi-anasfaliston-yperilikon",
   "cat": "income",
   "title": "Σύνταξη Ανασφάλιστων Υπερηλίκων",
   "amount": "Έως 418,95 € τον μήνα",
   "status": "open",
   "deadline": "Όλο τον χρόνο",
   "what": "Μηνιαία βοήθεια για ηλικιωμένους που δεν έχουν ένσημα για σύνταξη. Όποιος παίρνει πολύ μικρή σύνταξη μπορεί να πάρει τη διαφορά.",
   "who": "Από 67 ετών, με εισόδημα έως 4.320 € τον χρόνο (ένα άτομο) ή 8.640 € (ζευγάρι) και ακίνητα έως 90.000 €. Πρέπει να ζεις μόνιμα στην Ελλάδα τουλάχιστον 15 χρόνια.",
   "note": "Μόνο αν είσαι 67 και πάνω",
   "docs": [
    "Ταυτότητα ή διαβατήριο",
    "ΑΜΚΑ και ΑΦΜ",
    "Πιστοποιητικό οικογενειακής κατάστασης",
    "Στοιχεία εισοδήματος και ακινήτων",
    "IBAN στο όνομά σου"
   ],
   "steps": [
    "Τηλεφώνησε στον δήμο σου και ζήτησε το Κέντρο Κοινότητας.",
    "Ρώτα ποια χαρτιά χρειάζονται για τη δική σου περίπτωση.",
    "Πήγαινε στο ραντεβού. Η αίτηση γίνεται εκεί.",
    "Κράτα αντίγραφο και τον αριθμό της αίτησης."
   ],
   "tip": "Ολόκληρο το ποσό το παίρνει όποιος ζει στην Ελλάδα τουλάχιστον 35 χρόνια. Για λιγότερα χρόνια είναι μικρότερο. Η αίτηση γίνεται στο Κέντρο Κοινότητας και όχι από το σπίτι.",
   "infoOnly": true,
   "url": "https://opeka.gov.gr/anasfalistoi-yperilikes/epidoma-koinonikis-allilengyis-anasfaliston-yperilikon/",
   "src": [
    "ΟΠΕΚΑ, ανασφάλιστοι υπερήλικες",
    "https://opeka.gov.gr/anasfalistoi-yperilikes/epidoma-koinonikis-allilengyis-anasfaliston-yperilikon/nomothesia/"
   ],
   "rules": {
    "age": [
     "65+"
    ],
    "work": [
     "none",
     "unemployed",
     "freelancer"
    ],
    "cap": {
     "single": [
      4320,
      4320
     ],
     "married": [
      8640,
      8640
     ],
     "kids": [
      4320,
      8640
     ]
    }
   },
   "en": {
    "title": "Pension for Uninsured Elderly People",
    "amount": "Up to €418.95 a month",
    "deadline": "All year round",
    "note": "Only if you are 67 or older",
    "what": "Monthly help for elderly people who don't have enough insured days for a pension. If you get a very small pension, you may be paid the difference.",
    "who": "From age 67, with income up to €4,320 a year (one person) or €8,640 (couple) and property up to €90,000. You must have lived permanently in Greece for at least 15 years.",
    "docs": [
     "ID card or passport",
     "AMKA and AFM (tax number)",
     "Family status certificate",
     "Proof of income and property",
     "IBAN bank account number in your name"
    ],
    "steps": [
     "Call your municipality and ask for the Community Centre.",
     "Ask which documents you need in your case.",
     "Go to the appointment. You apply there.",
     "Keep a copy and the application number."
    ],
    "tip": "You get the full amount if you have lived in Greece for at least 35 years. For fewer years it is lower. You apply at the Community Centre, not from home.",
    "src": "OPEKA, uninsured elderly people"
   },
   "sq": {
    "title": "Pensioni për të Moshuarit e Pasiguruar",
    "amount": "Deri 418,95 € në muaj",
    "deadline": "Gjatë gjithë vitit",
    "note": "Vetëm nëse jeni 67 vjeç e lart",
    "what": "Ndihmë mujore për të moshuar që nuk kanë mjaft ditë sigurimi për pension. Kush merr një pension shumë të vogël mund të marrë diferencën.",
    "who": "Nga 67 vjeç, me të ardhura deri 4.320 € në vit (një person) ose 8.640 € (çift) dhe prona deri 90.000 €. Duhet të keni banim të përhershëm në Greqi për të paktën 15 vite.",
    "docs": [
     "Letërnjoftim ose pasaportë",
     "AMKA dhe AFM",
     "Certifikatë familjare",
     "Të dhëna për të ardhurat dhe pronat",
     "Numri i llogarisë bankare (IBAN) në emrin tuaj"
    ],
    "steps": [
     "Telefononi bashkinë dhe kërkoni Qendrën e Komunitetit.",
     "Pyesni cilat dokumente duhen për rastin tuaj.",
     "Shkoni në takim. Aplikimi bëhet aty.",
     "Mbani një kopje dhe numrin e aplikimit."
    ],
    "tip": "Shumën e plotë e merr kush jeton në Greqi të paktën 35 vite. Për më pak vite është më e vogël. Aplikimi bëhet në Qendrën e Komunitetit dhe jo nga shtëpia.",
    "src": "OPEKA, të moshuarit e pasiguruar"
   },
   "ru": {
    "title": "Пенсия для пожилых без страхового стажа",
    "amount": "До 418,95 € в месяц",
    "deadline": "Круглый год",
    "note": "Только если вам 67 лет или больше",
    "what": "Ежемесячная помощь пожилым людям, у которых не хватает страховых дней для пенсии. Если у вас очень маленькая пенсия, вам могут доплатить разницу.",
    "who": "С 67 лет, при доходе до 4 320 € в год (один человек) или 8 640 € (пара) и недвижимости до 90 000 €. Нужно постоянно жить в Греции не менее 15 лет.",
    "docs": [
     "Удостоверение личности или паспорт",
     "AMKA и AFM",
     "Справка о составе семьи",
     "Данные о доходах и недвижимости",
     "Номер банковского счёта (IBAN) на ваше имя"
    ],
    "steps": [
     "Позвоните в муниципалитет и спросите Общественный центр (Kentro Koinotitas).",
     "Узнайте, какие документы нужны в вашем случае.",
     "Придите на приём. Заявление подают там.",
     "Сохраните копию и номер заявления."
    ],
    "tip": "Полную сумму получают те, кто живёт в Греции не менее 35 лет. Если меньше, сумма ниже. Заявление подают в Общественном центре, а не из дома.",
    "src": "OPEKA, пожилые без страхового стажа"
   }
  },
  {
   "id": "karta",
   "slug": "karta-anergias",
   "cat": "paperwork",
   "title": "Ψηφιακή Κάρτα Ανεργίας",
   "amount": "Δωρεάν λεωφορεία και εκπτώσεις",
   "status": "open",
   "deadline": "Όλο τον χρόνο",
   "what": "Βγάζεις και ανανεώνεις την κάρτα ανεργίας από το κινητό, χωρίς να πας στη ΔΥΠΑ. Με αυτήν μπορείς να ζητήσεις δωρεάν μετακινήσεις σε Αθήνα και Θεσσαλονίκη, και άλλες παροχές.",
   "who": "Για όποιον δεν δουλεύει και ψάχνει δουλειά.",
   "docs": [
    "Κωδικοί Taxisnet ή κωδικοί ΔΥΠΑ",
    "Ταυτότητα ή διαβατήριο"
   ],
   "steps": [
    "Πάτησε το μπλε κουμπί για να ανοίξει η σελίδα στο gov.gr.",
    "Κάνε εγγραφή με τους κωδικούς Taxisnet.",
    "Αποθήκευσε την κάρτα στο κινητό με την εφαρμογή Gov.gr Wallet.",
    "Ανανέωσέ την κάθε 3 μήνες, τις τελευταίες 20 ημέρες πριν λήξει."
   ],
   "url": "https://www.gov.gr/el/services/1001283/ekdose-deltiou-anergias",
   "tip": "Η κάρτα δεν φέρνει μόνη της το επίδομα ανεργίας. Θέλει ξεχωριστή αίτηση μέσα σε 60 ημέρες από την απόλυση.",
   "src": [
    "Μίτος, Εθνικό Μητρώο Διαδικασιών",
    "https://mitos.gov.gr/index.php/ΔΔ:Έκδοση_δελτίου_ανεργίας"
   ],
   "rules": {
    "work": [
     "unemployed"
    ]
   },
   "en": {
    "title": "Digital Unemployment Card",
    "amount": "Free buses and discounts",
    "deadline": "All year round",
    "what": "Get and renew your unemployment card from your phone, without going to DYPA. With it you can ask for free public transport in Athens and Thessaloniki, and other benefits.",
    "who": "For anyone who is out of work and looking for a job.",
    "docs": [
     "Taxisnet or DYPA codes",
     "ID card or passport"
    ],
    "steps": [
     "Press the blue button to open the page on gov.gr.",
     "Register with your Taxisnet codes.",
     "Save the card on your phone with the Gov.gr Wallet app.",
     "Renew it every 3 months, in the last 20 days before it expires."
    ],
    "tip": "The card alone does not bring you unemployment benefit. That needs a separate application within 60 days of losing your job.",
    "src": "Mitos, National Registry of Procedures"
   },
   "sq": {
    "title": "Karta Digjitale e Papunësisë",
    "amount": "Autobus falas dhe zbritje",
    "deadline": "Gjatë gjithë vitit",
    "what": "Merrni dhe rinovoni kartën e papunësisë nga telefoni, pa shkuar në DYPA. Me të mund të kërkoni transport falas në Athinë dhe Selanik, dhe ndihma të tjera.",
    "who": "Për këdo që nuk punon dhe kërkon punë.",
    "docs": [
     "Kodet Taxisnet ose kodet e DYPA",
     "Letërnjoftim ose pasaportë"
    ],
    "steps": [
     "Shtypni butonin blu për të hapur faqen në gov.gr.",
     "Regjistrohuni me kodet Taxisnet.",
     "Ruajeni kartën në telefon me aplikacionin Gov.gr Wallet.",
     "Rinovojeni çdo 3 muaj, në 20 ditët e fundit para se të skadojë."
    ],
    "tip": "Karta vetëm nuk ju jep ndihmën e papunësisë. Duhet aplikim i veçantë brenda 60 ditëve nga largimi nga puna.",
    "src": "Mitos, Regjistri Kombëtar i Procedurave"
   },
   "ru": {
    "title": "Цифровая карта безработного",
    "amount": "Бесплатный транспорт и скидки",
    "deadline": "Круглый год",
    "what": "Получайте и продлевайте карту безработного с телефона, не посещая DYPA. С ней можно попросить бесплатный проезд в Афинах и Салониках и другие льготы.",
    "who": "Для всех, кто не работает и ищет работу.",
    "docs": [
     "Коды Taxisnet или коды DYPA",
     "Удостоверение личности или паспорт"
    ],
    "steps": [
     "Нажмите синюю кнопку, чтобы открыть страницу на gov.gr.",
     "Зарегистрируйтесь с кодами Taxisnet.",
     "Сохраните карту в телефоне в приложении Gov.gr Wallet.",
     "Продлевайте её каждые 3 месяца, в последние 20 дней до окончания срока."
    ],
    "tip": "Сама карта не даёт пособия по безработице. Нужно отдельное заявление в течение 60 дней после увольнения.",
    "src": "Mitos, Национальный реестр процедур"
   }
  },
  {
   "id": "exousiodotisi",
   "slug": "exousiodotisi-gov-gr",
   "cat": "paperwork",
   "title": "Εξουσιοδότηση Χωρίς Ουρά",
   "amount": "Δωρεάν, σε 10 λεπτά",
   "status": "open",
   "deadline": "Όλο τον χρόνο",
   "what": "Δίνεις σε κάποιον δικό σου την άδεια να κάνει μια δουλειά για σένα, χωρίς να πας στο ΚΕΠ. Το έγγραφο βγαίνει αμέσως και ισχύει σαν να είχε σφραγίδα.",
   "who": "Για όλους. Βοηθά πολύ όσους δυσκολεύονται να μετακινηθούν.",
   "docs": [
    "Κωδικοί Taxisnet ή κωδικοί της τράπεζάς σου",
    "Κινητό, για τον κωδικό επιβεβαίωσης",
    "Ονοματεπώνυμο και ΑΦΜ του ανθρώπου που εξουσιοδοτείς"
   ],
   "steps": [
    "Πάτησε το μπλε κουμπί για να ανοίξει η υπηρεσία στο gov.gr.",
    "Συνδέσου με Taxisnet ή με τους κωδικούς της τράπεζάς σου.",
    "Γράψε ποιον εξουσιοδοτείς και για ποια δουλειά.",
    "Βάλε τον κωδικό που θα έρθει στο κινητό και κατέβασε το έγγραφο."
   ],
   "url": "https://www.gov.gr/org/grnet/ellenes-tou-exoterikou/ekdose-exousiodoteses",
   "src": [
    "gov.gr",
    "https://www.gov.gr/org/grnet/ellenes-tou-exoterikou/ekdose-exousiodoteses"
   ],
   "rules": {},
   "en": {
    "title": "Authorisation Without Queues",
    "amount": "Free, in 10 minutes",
    "deadline": "All year round",
    "what": "You give someone you trust permission to do something for you, without going to a KEP. The document is issued at once and is as valid as a stamped one.",
    "who": "For everyone. It helps a lot if you find it hard to travel.",
    "docs": [
     "Taxisnet codes or your online banking codes",
     "Mobile phone, for the confirmation code",
     "Full name and tax number (AFM) of the person you authorise"
    ],
    "steps": [
     "Press the blue button to open the service on gov.gr.",
     "Log in with Taxisnet or your online banking codes.",
     "Write who you authorise and what for.",
     "Enter the code sent to your phone and download the document."
    ],
    "src": "gov.gr"
   },
   "sq": {
    "title": "Autorizim pa Radhë",
    "amount": "Falas, në 10 minuta",
    "deadline": "Gjatë gjithë vitit",
    "what": "I jepni leje një njeriu tuaj të kryejë një punë për ju, pa shkuar në KEP. Dokumenti del menjëherë dhe vlen njësoj si ai me vulë.",
    "who": "Për të gjithë. Ndihmon shumë ata që e kanë të vështirë të lëvizin.",
    "docs": [
     "Kodet Taxisnet ose kodet e bankës suaj online",
     "Telefon celular, për kodin e konfirmimit",
     "Emri i plotë dhe AFM e personit që autorizoni"
    ],
    "steps": [
     "Shtypni butonin blu për të hapur shërbimin në gov.gr.",
     "Hyni me Taxisnet ose me kodet e bankës online.",
     "Shkruani kë autorizoni dhe për çfarë.",
     "Vendosni kodin që vjen në telefon dhe shkarkoni dokumentin."
    ],
    "src": "gov.gr"
   },
   "ru": {
    "title": "Доверенность без очереди",
    "amount": "Бесплатно, за 10 минут",
    "deadline": "Круглый год",
    "what": "Вы разрешаете своему человеку сделать что-то за вас, не посещая KEP. Документ готов сразу и действует так же, как с печатью.",
    "who": "Для всех. Очень помогает тем, кому трудно ездить.",
    "docs": [
     "Коды Taxisnet или коды онлайн-банка",
     "Мобильный телефон для кода подтверждения",
     "Полное имя и AFM человека, которому вы доверяете"
    ],
    "steps": [
     "Нажмите синюю кнопку, чтобы открыть услугу на gov.gr.",
     "Войдите с Taxisnet или кодами онлайн-банка.",
     "Напишите, кому и что вы доверяете.",
     "Введите код, который придёт на телефон, и скачайте документ."
    ],
    "src": "gov.gr"
   }
  },
  {
   "id": "syntagi",
   "slug": "ayli-syntagografisi",
   "cat": "paperwork",
   "title": "Συνταγές Γιατρού στο Κινητό",
   "amount": "Χωρίς χαρτί και μετακίνηση",
   "status": "open",
   "deadline": "Όλο τον χρόνο",
   "what": "Ο γιατρός σού στέλνει τη συνταγή με μήνυμα ή email. Πηγαίνεις στο φαρμακείο με το κινητό και τον ΑΜΚΑ σου.",
   "who": "Για όλους όσοι έχουν ΑΜΚΑ.",
   "docs": [
    "ΑΜΚΑ",
    "Αριθμός κινητού ή email",
    "Κωδικοί Taxisnet, μόνο για την πρώτη φορά"
   ],
   "steps": [
    "Πάτησε το μπλε κουμπί για να ανοίξει η υπηρεσία στο gov.gr.",
    "Συνδέσου και δήλωσε το κινητό ή το email σου.",
    "Ζήτησε από τον γιατρό να σου στέλνει τις συνταγές ηλεκτρονικά.",
    "Δείξε το μήνυμα στο φαρμακείο."
   ],
   "tip": "Αν χάσεις το μήνυμα, ο φαρμακοποιός βρίσκει τη συνταγή με τον ΑΜΚΑ σου και έναν κωδικό που έρχεται στο κινητό.",
   "url": "https://www.gov.gr/ipiresies/ugeia-kai-pronoia/phakelos-ugeias/aule-suntagographese",
   "src": [
    "gov.gr",
    "https://www.gov.gr/ipiresies/ugeia-kai-pronoia/phakelos-ugeias/aule-suntagographese"
   ],
   "rules": {},
   "en": {
    "title": "Prescriptions on Your Phone",
    "amount": "No paper, no trips",
    "deadline": "All year round",
    "what": "Your doctor sends you the prescription by text message or email. You go to the pharmacy with your phone and your AMKA.",
    "who": "For everyone who has an AMKA.",
    "docs": [
     "AMKA (social security number)",
     "Mobile number or email",
     "Taxisnet codes, only the first time"
    ],
    "steps": [
     "Press the blue button to open the service on gov.gr.",
     "Log in and enter your mobile number or email.",
     "Ask your doctor to send your prescriptions electronically.",
     "Show the message at the pharmacy."
    ],
    "tip": "If you lose the message, the pharmacist can find the prescription with your AMKA and a code sent to your phone.",
    "src": "gov.gr"
   },
   "sq": {
    "title": "Recetat e Mjekut në Telefon",
    "amount": "Pa letra dhe pa lëvizje",
    "deadline": "Gjatë gjithë vitit",
    "what": "Mjeku ju dërgon recetën me mesazh ose email. Shkoni në farmaci me telefonin dhe AMKA-në tuaj.",
    "who": "Për të gjithë ata që kanë AMKA.",
    "docs": [
     "AMKA",
     "Numër celulari ose email",
     "Kodet Taxisnet, vetëm herën e parë"
    ],
    "steps": [
     "Shtypni butonin blu për të hapur shërbimin në gov.gr.",
     "Hyni dhe deklaroni numrin e celularit ose emailin.",
     "Kërkojini mjekut t'jua dërgojë recetat elektronikisht.",
     "Tregoni mesazhin në farmaci."
    ],
    "tip": "Nëse e humbni mesazhin, farmacisti e gjen recetën me AMKA-në tuaj dhe një kod që vjen në telefon.",
    "src": "gov.gr"
   },
   "ru": {
    "title": "Рецепты врача в телефоне",
    "amount": "Без бумаги и поездок",
    "deadline": "Круглый год",
    "what": "Врач присылает рецепт сообщением или по email. Вы идёте в аптеку с телефоном и своим AMKA.",
    "who": "Для всех, у кого есть AMKA.",
    "docs": [
     "AMKA",
     "Номер мобильного или email",
     "Коды Taxisnet, только в первый раз"
    ],
    "steps": [
     "Нажмите синюю кнопку, чтобы открыть услугу на gov.gr.",
     "Войдите и укажите номер мобильного или email.",
     "Попросите врача присылать рецепты в электронном виде.",
     "Покажите сообщение в аптеке."
    ],
    "tip": "Если вы потеряли сообщение, аптекарь найдёт рецепт по вашему AMKA и коду, который придёт на телефон.",
    "src": "gov.gr"
   }
  }
 ]
};
