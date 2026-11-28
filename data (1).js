/* ===== TRUSTJO MOCK DATABASE ===== */
const DB = {
  businesses: [
    {
      id: 1,
      name: "عيادة الدكتور أحمد الخالدي",
      slug: "dr-ahmad-khalidi",
      category: "doctors",
      specialty: "طب عام وأسرة",
      avatar: "أ",
      color: "#3B82F6",
      rating: 4.8,
      reviewCount: 127,
      verified: true,
      premium: true,
      governorate: "amman",
      area: "sweifiyyeh",
      address: "شارع الجاردنز، خلف مجمع الجاردنز، عمان",
      phone: "+962 6 581 2200",
      whatsapp: "+962 79 500 1122",
      email: "clinic@dr-khalidi.jo",
      hours: "السبت–الخميس: 9ص–1م، 4م–8م",
      description: "عيادة متخصصة بالطب العام وطب الأسرة، خبرة تتجاوز 20 عاماً في خدمة المرضى. نقدم خدمات الكشف الطبي، والمتابعة المزمنة، والطوارئ الخفيفة.",
      services: ["كشف طبي عام", "متابعة الأمراض المزمنة", "تطعيمات", "فحوصات مخبرية"],
      photos: [],
      reviews: [
        { id: 1, userId: 2, name: "أم كريم", avatar: "أ", avatarColor: "#8B5CF6", rating: 5, text: "الدكتور محترم جداً وعنده صبر مع المرضى. شرح لي الوضع الصحي بالتفصيل وما اقتصر على الوصفة بس. أنصح فيه.", date: "2024-11-20", proofType: "photo", status: "approved", helpful: 23 },
        { id: 2, userId: 3, name: "خالد المصري", avatar: "خ", avatarColor: "#F59E0B", rating: 4, text: "الانتظار طويل شوي بس الخدمة ممتازة. الدكتور مدقق وما يتعجل بالفحص. العيادة نظيفة ومرتبة.", date: "2024-11-05", proofType: "invoice", status: "approved", helpful: 11 },
        { id: 3, userId: 4, name: "فاطمة ع.", avatar: "ف", avatarColor: "#10B981", rating: 5, text: "زرت العيادة لأول مرة بناءً على توصية صديقتي وما ندمت. الدكتور شاطر وأسعاره معقولة مقارنةً بغيره.", date: "2024-10-28", proofType: "video", status: "approved", helpful: 18 }
      ]
    },
    {
      id: 2,
      name: "المحامي سامر الحسن – مكتب قانوني",
      slug: "samer-hassan-law",
      category: "lawyers",
      specialty: "قانون مدني وتجاري",
      avatar: "س",
      color: "#6366F1",
      rating: 4.6,
      reviewCount: 84,
      verified: true,
      premium: false,
      governorate: "amman",
      area: "abdali",
      address: "شارع المدينة المنورة، مقابل مجمع العبدلي، عمان",
      phone: "+962 6 462 0088",
      whatsapp: "+962 77 400 2200",
      email: "samer.hassan@law.jo",
      hours: "الأحد–الخميس: 9ص–5م",
      description: "مكتب قانوني متخصص في القانون المدني والتجاري وقضايا الشركات. خبرة أكثر من 15 سنة في المحاكم الأردنية.",
      services: ["تأسيس شركات", "عقود تجارية", "قضايا مدنية", "توثيق عقارات"],
      photos: [],
      reviews: [
        { id: 4, userId: 5, name: "م. رامي النجار", avatar: "ر", avatarColor: "#EF4444", rating: 5, text: "تعاملت مع مكتب سامر لتأسيس شركتي وكان محترف جداً. أنجز كل الأوراق بوقت قياسي وبسعر عادل.", date: "2024-11-18", proofType: "invoice", status: "approved", helpful: 31 },
        { id: 5, userId: 6, name: "نور الدين", avatar: "ن", avatarColor: "#0EA5E9", rating: 4, text: "جيد في قضايا العقارات، وضح لي خطوات العملية بدون تعقيد. سيتابع قضيتي لحد النهاية.", date: "2024-10-30", proofType: "photo", status: "approved", helpful: 14 }
      ]
    },
    {
      id: 3,
      name: "أبو يوسف للكهرباء والصيانة",
      slug: "abu-yusuf-electric",
      category: "electricians",
      specialty: "كهرباء منزلية وصيانة عامة",
      avatar: "ك",
      color: "#F59E0B",
      rating: 4.7,
      reviewCount: 203,
      verified: true,
      premium: true,
      governorate: "amman",
      area: "abu-nusair",
      address: "أبو نصير، شارع الحرية، عمان",
      phone: "+962 79 123 4567",
      whatsapp: "+962 79 123 4567",
      email: "",
      hours: "يومياً: 8ص–8م",
      description: "خدمات كهربائية شاملة للمنازل والمحلات. إصلاح أعطال، تمديدات جديدة، لوحات كهربائية، وأنظمة تأريض. خبرة 25 عاماً.",
      services: ["إصلاح أعطال كهربائية", "تركيب لوحات", "تمديد أسلاك", "تركيب إضاءة"],
      photos: [],
      reviews: [
        { id: 6, userId: 7, name: "عبدالله م.", avatar: "ع", avatarColor: "#8B5CF6", rating: 5, text: "أبو يوسف رجل أمانة. جاء بنفس اليوم وحل المشكلة بأقل تكلفة ممكنة. ما حاول يغالي زي غيره.", date: "2024-11-22", proofType: "photo", status: "approved", helpful: 45 },
        { id: 7, userId: 8, name: "منى الطراونة", avatar: "م", avatarColor: "#10B981", rating: 5, text: "ممتاز وسريع وأمين. غير عندي كل الأسلاك القديمة بسعر معقول وشغله كان نظيف جداً.", date: "2024-11-10", proofType: "invoice", status: "approved", helpful: 28 },
        { id: 8, userId: 9, name: "رائد الزيدي", avatar: "ر", avatarColor: "#F59E0B", rating: 4, text: "شغل محترم وملتزم بالمواعيد. السعر عادل. بنصح فيه لأي شخص بمنطقة أبو نصير.", date: "2024-11-01", proofType: "video", status: "approved", helpful: 19 }
      ]
    },
    {
      id: 4,
      name: "صالون حلاقة الرجولة",
      slug: "rujula-barbershop",
      category: "barbers",
      specialty: "حلاقة وعناية رجالية",
      avatar: "ح",
      color: "#EC4899",
      rating: 4.9,
      reviewCount: 318,
      verified: true,
      premium: true,
      governorate: "amman",
      area: "sweifiyyeh",
      address: "الصويفية، بجانب مجمع النور، عمان",
      phone: "+962 79 777 8899",
      whatsapp: "+962 79 777 8899",
      email: "",
      hours: "السبت–الخميس: 10ص–10م، الجمعة: 2م–10م",
      description: "صالون رجالي متخصص بأحدث أساليب الحلاقة وتصفيف اللحى. بيئة مريحة وخدمة على أعلى مستوى.",
      services: ["حلاقة شعر", "تشكيل لحية", "عناية بالبشرة", "كيرياتين"],
      photos: [],
      reviews: [
        { id: 9, userId: 10, name: "يوسف العلي", avatar: "ي", avatarColor: "#6366F1", rating: 5, text: "أفضل صالون جربته بعمان بفرق كبير. الحلاق شاطر وعنده ذوق. بروح عنده من 3 سنين وما رح أبدل.", date: "2024-11-25", proofType: "photo", status: "approved", helpful: 67 }
      ]
    },
    {
      id: 5,
      name: "مطعم أم موسى – مأكولات بيتية",
      slug: "um-musa-restaurant",
      category: "restaurants",
      specialty: "أكل بيتي أردني",
      avatar: "م",
      color: "#EF4444",
      rating: 4.5,
      reviewCount: 156,
      verified: false,
      premium: false,
      governorate: "irbid",
      area: "",
      address: "شارع الجامعة الأردنية، إربد",
      phone: "+962 2 710 5500",
      whatsapp: "+962 79 300 4400",
      email: "",
      hours: "يومياً: 11ص–10م",
      description: "مطعم للأكل البيتي الأردني الأصيل. منسف، مقلوبة، أرز بالدجاج. طعم البيت بأسعار منيحة.",
      services: ["منسف", "مقلوبة", "وجبات يومية", "توصيل"],
      photos: [],
      reviews: [
        { id: 10, userId: 11, name: "سالم العبادي", avatar: "س", avatarColor: "#F59E0B", rating: 5, text: "المنسف عندهم ما شاء الله زي البيت! رخيص وكريمين. بيوصلوا برضو ووقت التوصيل منيح.", date: "2024-11-20", proofType: "photo", status: "approved", helpful: 22 },
        { id: 11, userId: 12, name: "جمال الحسين", avatar: "ج", avatarColor: "#3B82F6", rating: 4, text: "أكل طيب ومقبول السعر. مكان بسيط بس النظافة تمام. الخدمة شوي بطيئة أوقات.", date: "2024-11-08", proofType: "photo", status: "approved", helpful: 9 }
      ]
    },
    {
      id: 6,
      name: "معلم حسام – دروس خصوصية رياضيات",
      slug: "hussam-math-tutor",
      category: "tutors",
      specialty: "رياضيات – ثانوي وجامعي",
      avatar: "ح",
      color: "#0EA5E9",
      rating: 4.9,
      reviewCount: 91,
      verified: true,
      premium: false,
      governorate: "amman",
      area: "sweifeh",
      address: "صويلح، شارع الوادي، عمان",
      phone: "+962 79 555 0011",
      whatsapp: "+962 79 555 0011",
      email: "hussam.math@gmail.com",
      hours: "يومياً: 3م–9م",
      description: "معلم متخصص في الرياضيات للمرحلة الثانوية (التوجيهي) وطلاب الجامعات. أسلوب تبسيط مميز وخبرة 12 سنة.",
      services: ["رياضيات توجيهي", "رياضيات جامعية", "إحصاء", "فيزياء"],
      photos: [],
      reviews: [
        { id: 12, userId: 13, name: "والد الطالب ريم", avatar: "و", avatarColor: "#10B981", rating: 5, text: "معلم ممتاز. ابنتي كانت راسبة بالرياضيات وبعد شهرين مع معلم حسام جابت 85. شكراً جزيلاً.", date: "2024-11-12", proofType: "photo", status: "approved", helpful: 44 }
      ]
    },
    {
      id: 7,
      name: "ورشة أبو مهنا – ميكانيك وكهرباء سيارات",
      slug: "abu-mihna-garage",
      category: "mechanics",
      specialty: "صيانة سيارات جميع الأنواع",
      avatar: "م",
      color: "#374151",
      rating: 4.4,
      reviewCount: 174,
      verified: true,
      premium: false,
      governorate: "zarqa",
      area: "",
      address: "الزرقاء، شارع أبو بكر الصديق",
      phone: "+962 5 390 1234",
      whatsapp: "+962 79 900 5678",
      email: "",
      hours: "السبت–الخميس: 8ص–6م",
      description: "ورشة متخصصة بصيانة السيارات، كهرباء، ميكانيك، وسمكرة. تعامل مع جميع الأنواع والموديلات.",
      services: ["تغيير زيت", "فحص دوري", "كهرباء سيارات", "بلي وفرامل"],
      photos: [],
      reviews: [
        { id: 13, userId: 14, name: "علي الشوابكة", avatar: "ع", avatarColor: "#6366F1", rating: 4, text: "ورشة أمينة والشغل زين. فحصوا سيارتي وما حاولوا يبالغوا بالمشاكل. سعر منيح للزيت والفحص.", date: "2024-11-15", proofType: "invoice", status: "approved", helpful: 17 }
      ]
    },
    {
      id: 8,
      name: "أبو جهاد – سباكة وصحية",
      slug: "abu-jihad-plumbing",
      category: "plumbers",
      specialty: "سباكة وأعمال صحية",
      avatar: "س",
      color: "#6366F1",
      rating: 4.3,
      reviewCount: 89,
      verified: false,
      premium: false,
      governorate: "amman",
      area: "abu-nusair",
      address: "أبو نصير، قرب جامع الحرية، عمان",
      phone: "+962 79 111 9988",
      whatsapp: "+962 79 111 9988",
      email: "",
      hours: "يومياً: 7ص–9م (طوارئ 24 ساعة)",
      description: "سباك محترف بخبرة 18 سنة. إصلاح تسربات، تركيب بانيوهات وأطقم حمامات، أعمال سباكة جديدة.",
      services: ["إصلاح تسربات", "تركيب حمامات", "صرف مسدود", "أعمال جديدة"],
      photos: [],
      reviews: [
        { id: 14, userId: 15, name: "نضال ح.", avatar: "ن", avatarColor: "#F59E0B", rating: 4, text: "جاء سريع لما اتصلت عشان تسرب ماء. حل المشكلة بنص ساعة. السعر معقول.", date: "2024-11-18", proofType: "photo", status: "approved", helpful: 12 }
      ]
    },
    {
      id: 9,
      name: "مكتب نور – تصميم جرافيك وويب",
      slug: "noor-design-office",
      category: "designers",
      specialty: "تصميم جرافيك وتطوير مواقع",
      avatar: "ت",
      color: "#8B5CF6",
      rating: 4.7,
      reviewCount: 62,
      verified: true,
      premium: true,
      governorate: "amman",
      area: "sweifiyyeh",
      address: "الصويفية، برج المدينة، الطابق 3، عمان",
      phone: "+962 79 666 3344",
      whatsapp: "+962 79 666 3344",
      email: "info@noor-design.jo",
      hours: "الأحد–الخميس: 9ص–6م",
      description: "مكتب تصميم متكامل. هوية بصرية، تصميم مطبوعات، مواقع إلكترونية، وتطبيقات موبايل.",
      services: ["هوية بصرية", "موقع إلكتروني", "تصميم إعلانات", "تطبيق موبايل"],
      photos: [],
      reviews: [
        { id: 15, userId: 16, name: "شركة الوفاء", avatar: "ش", avatarColor: "#3B82F6", rating: 5, text: "صمموا لنا موقع الشركة وهوية كاملة. التعامل احترافي والتسليم كان في الوقت المحدد. بنشكرهم.", date: "2024-11-20", proofType: "invoice", status: "approved", helpful: 29 }
      ]
    },
    {
      id: 10,
      name: "مكتب الربيع للمحاسبة والضرائب",
      slug: "al-rabee-accounting",
      category: "accountants",
      specialty: "محاسبة وضرائب",
      avatar: "م",
      color: "#059669",
      rating: 4.6,
      reviewCount: 48,
      verified: true,
      premium: false,
      governorate: "amman",
      area: "abdali",
      address: "العبدلي، شارع مكة، عمان",
      phone: "+962 6 465 7700",
      whatsapp: "+962 79 800 1133",
      email: "rabee@accounting.jo",
      hours: "الأحد–الخميس: 8ص–5م",
      description: "مكتب محاسبة قانونية معتمد. خدمات ضريبية، تدقيق حسابات، كشوف رواتب، ودراسات جدوى.",
      services: ["إقرارات ضريبية", "تدقيق حسابات", "كشوف رواتب", "دراسة جدوى"],
      photos: [],
      reviews: [
        { id: 16, userId: 17, name: "م. فادي جابر", avatar: "ف", avatarColor: "#EC4899", rating: 5, text: "تعاملنا معهم منذ سنتين لشركتنا. منضبطون ودقيقون وسعرهم أفضل من كثير في السوق.", date: "2024-11-05", proofType: "invoice", status: "approved", helpful: 20 }
      ]
    }
  ],

  pendingReviews: [
    { id: 101, businessId: 1, businessName: "عيادة الدكتور أحمد الخالدي", userId: 20, name: "أسامة ب.", rating: 2, text: "الانتظار كان ساعة ونص وما في مواعيد منظمة. الدكتور ما أعطاني وقت كافي للشرح.", date: "2024-11-27", proofType: "photo", status: "pending" },
    { id: 102, businessId: 3, businessName: "أبو يوسف للكهرباء والصيانة", userId: 21, name: "راما الرشيد", rating: 5, text: "خدمة ممتازة وسريعة. حل المشكلة اللي عندي بوقت قصير وبسعر معقول جداً.", date: "2024-11-27", proofType: "invoice", status: "pending" },
    { id: 103, businessId: 5, businessName: "مطعم أم موسى", userId: 22, name: "كريم أ.", rating: 3, text: "الأكل طيب بس التوصيل أخذ وقت طويل، تقريباً ساعتين.", date: "2024-11-26", proofType: "photo", status: "pending" },
    { id: 104, businessId: 9, businessName: "مكتب نور – تصميم", userId: 23, name: "شركة المدار", rating: 4, text: "شغل احترافي لكن التواصل أحياناً يتأخر. النتيجة النهائية كانت ممتازة.", date: "2024-11-25", proofType: "invoice", status: "pending" }
  ],

  pendingBusinesses: [
    { id: 201, name: "مركز دكتورة ريم للأسنان", category: "doctors", governorate: "amman", area: "sweifiyyeh", phone: "+962 79 444 5566", email: "reem.dental@gmail.com", submittedDate: "2024-11-26", status: "pending" },
    { id: 202, name: "معلمة هيفاء – لغة إنجليزية", category: "tutors", governorate: "amman", area: "sweifeh", phone: "+962 79 333 8877", email: "haifa.eng@gmail.com", submittedDate: "2024-11-25", status: "pending" },
    { id: 203, name: "صالون سيدات الأميرة", category: "barbers", governorate: "irbid", area: "", phone: "+962 2 720 3344", email: "", submittedDate: "2024-11-24", status: "pending" }
  ],

  users: [
    { id: 1, name: "أحمد الأدمن", email: "admin@trustjo.jo", role: "admin", phone: "+962 79 100 0001", verified: true },
    { id: 2, name: "أم كريم", email: "umkarim@gmail.com", role: "customer", phone: "+962 79 200 0002", verified: true },
    { id: 3, name: "خالد المصري", email: "k.masri@hotmail.com", role: "customer", phone: "+962 77 300 0003", verified: true }
  ],

  categories: [
    // ===== الصحة =====
    { id: "doctors", name: "أطباء", icon: "🏥", color: "#3B82F6", bg: "#EFF6FF", count: 420, parent: null, subcategories: [
      { id: "doctor-general", name: "طب عام وأسرة" },
      { id: "doctor-cardio", name: "أمراض قلب" },
      { id: "doctor-derm", name: "جلدية وتجميل" },
      { id: "doctor-ortho", name: "عظام ومفاصل" },
      { id: "doctor-neuro", name: "أعصاب" },
      { id: "doctor-pediatric", name: "أطفال وحديثي الولادة" },
      { id: "doctor-gyn", name: "نساء وولادة" },
      { id: "doctor-ent", name: "أنف وأذن وحنجرة" },
      { id: "doctor-eye", name: "عيون" },
      { id: "doctor-gastro", name: "جهاز هضمي" },
      { id: "doctor-uro", name: "مسالك بولية" },
      { id: "doctor-chest", name: "صدرية وتنفسية" },
      { id: "doctor-endo", name: "غدد وسكري" },
      { id: "doctor-psych", name: "نفسية وعقلية" },
      { id: "doctor-oncology", name: "أورام وسرطان" },
      { id: "doctor-surgery", name: "جراحة عامة" },
      { id: "doctor-plastic", name: "جراحة تجميلية" },
      { id: "doctor-rheum", name: "روماتيزم" },
      { id: "doctor-nephro", name: "كلى وغسيل" },
      { id: "doctor-allergy", name: "حساسية ومناعة" }
    ]},
    { id: "dentists", name: "أطباء أسنان", icon: "🦷", color: "#0EA5E9", bg: "#F0F9FF", count: 310, parent: null, subcategories: [
      { id: "dentist-general", name: "أسنان عامة" },
      { id: "dentist-ortho", name: "تقويم أسنان" },
      { id: "dentist-implant", name: "زراعة أسنان" },
      { id: "dentist-cosmetic", name: "تجميل وتبييض" },
      { id: "dentist-kids", name: "أسنان أطفال" },
      { id: "dentist-surgery", name: "جراحة فم وفكين" }
    ]},
    { id: "pharmacy", name: "صيدليات", icon: "💊", color: "#10B981", bg: "#F0FDF4", count: 580, parent: null, subcategories: [] },
    { id: "physio", name: "علاج طبيعي", icon: "🏃", color: "#F59E0B", bg: "#FFFBEB", count: 145, parent: null, subcategories: [
      { id: "physio-spine", name: "علاج العمود الفقري" },
      { id: "physio-sports", name: "إصابات رياضية" },
      { id: "physio-neuro", name: "تأهيل عصبي" },
      { id: "physio-kids", name: "علاج أطفال" }
    ]},
    { id: "labs", name: "مختبرات وأشعة", icon: "🔬", color: "#6366F1", bg: "#EEF2FF", count: 190, parent: null, subcategories: [
      { id: "lab-analysis", name: "تحاليل مخبرية" },
      { id: "lab-xray", name: "أشعة وتصوير" },
      { id: "lab-mri", name: "رنين مغناطيسي وسكانر" }
    ]},
    { id: "nursing", name: "تمريض منزلي", icon: "🩺", color: "#EC4899", bg: "#FDF2F8", count: 95, parent: null, subcategories: [] },
    { id: "optical", name: "بصريات ونظارات", icon: "👓", color: "#8B5CF6", bg: "#F5F3FF", count: 160, parent: null, subcategories: [] },
    { id: "nutrition", name: "تغذية وريجيم", icon: "🥗", color: "#059669", bg: "#F0FDF4", count: 112, parent: null, subcategories: [] },

    // ===== القانون والمال =====
    { id: "lawyers", name: "محامون", icon: "⚖️", color: "#6366F1", bg: "#EEF2FF", count: 180, parent: null, subcategories: [
      { id: "lawyer-civil", name: "قانون مدني" },
      { id: "lawyer-commercial", name: "قانون تجاري وشركات" },
      { id: "lawyer-family", name: "قانون أسرة وطلاق" },
      { id: "lawyer-criminal", name: "قانون جنائي" },
      { id: "lawyer-real-estate", name: "عقارات وعقود" },
      { id: "lawyer-labor", name: "قانون عمل" },
      { id: "lawyer-immigration", name: "جنسية وإقامة" }
    ]},
    { id: "accountants", name: "محاسبون", icon: "📊", color: "#059669", bg: "#F0FDF4", count: 130, parent: null, subcategories: [
      { id: "account-tax", name: "ضرائب ومالية" },
      { id: "account-audit", name: "تدقيق حسابات" },
      { id: "account-payroll", name: "رواتب وموارد بشرية" },
      { id: "account-feasibility", name: "دراسات جدوى" }
    ]},
    { id: "banks", name: "خدمات مالية", icon: "🏦", color: "#1D6EBF", bg: "#EFF6FF", count: 88, parent: null, subcategories: [
      { id: "finance-insurance", name: "تأمين" },
      { id: "finance-exchange", name: "صرافة" },
      { id: "finance-invest", name: "استثمار ومحافظ" }
    ]},
    { id: "notary", name: "كتّاب عدل وتوثيق", icon: "📜", color: "#374151", bg: "#F9FAFB", count: 72, parent: null, subcategories: [] },

    // ===== التعليم =====
    { id: "tutors", name: "مدرسون خصوصيون", icon: "📚", color: "#8B5CF6", bg: "#F5F3FF", count: 480, parent: null, subcategories: [
      { id: "tutor-math", name: "رياضيات" },
      { id: "tutor-science", name: "علوم وفيزياء وكيمياء" },
      { id: "tutor-arabic", name: "لغة عربية" },
      { id: "tutor-english", name: "لغة إنجليزية" },
      { id: "tutor-french", name: "لغة فرنسية" },
      { id: "tutor-history", name: "تاريخ وجغرافيا" },
      { id: "tutor-religion", name: "تربية إسلامية" },
      { id: "tutor-tawjihi", name: "توجيهي - عام" },
      { id: "tutor-university", name: "مساقات جامعية" }
    ]},
    { id: "nurseries", name: "حضانات ورياض أطفال", icon: "👶", color: "#F59E0B", bg: "#FFFBEB", count: 215, parent: null, subcategories: [] },
    { id: "training-centers", name: "مراكز تدريب", icon: "🎓", color: "#EF4444", bg: "#FEF2F2", count: 175, parent: null, subcategories: [
      { id: "training-it", name: "تقنية معلومات وبرمجة" },
      { id: "training-lang", name: "تعليم لغات" },
      { id: "training-driving", name: "تعليم قيادة" },
      { id: "training-beauty", name: "دورات تجميل" },
      { id: "training-cooking", name: "طبخ وحلويات" },
      { id: "training-sports", name: "لياقة وكمال أجسام" }
    ]},
    { id: "quran", name: "تحفيظ قرآن وتعليم ديني", icon: "📖", color: "#059669", bg: "#F0FDF4", count: 130, parent: null, subcategories: [] },

    // ===== البناء والصيانة =====
    { id: "electricians", name: "كهربائيون", icon: "⚡", color: "#F59E0B", bg: "#FFFBEB", count: 310, parent: null, subcategories: [
      { id: "electric-home", name: "كهرباء منزلية" },
      { id: "electric-industrial", name: "كهرباء صناعية" },
      { id: "electric-solar", name: "طاقة شمسية وألواح" },
      { id: "electric-panels", name: "لوحات كهربائية" },
      { id: "electric-cameras", name: "كاميرات وأنظمة أمان" }
    ]},
    { id: "plumbers", name: "سباكون", icon: "🔧", color: "#0EA5E9", bg: "#F0F9FF", count: 250, parent: null, subcategories: [
      { id: "plumber-home", name: "سباكة منزلية" },
      { id: "plumber-heating", name: "تدفئة وطباخات ماء" },
      { id: "plumber-sewage", name: "صرف صحي" },
      { id: "plumber-new", name: "أعمال سباكة جديدة" }
    ]},
    { id: "construction", name: "مقاولون وبناء", icon: "🏗️", color: "#78716C", bg: "#F5F5F4", count: 195, parent: null, subcategories: [
      { id: "construction-general", name: "مقاولات عامة" },
      { id: "construction-finishing", name: "تشطيبات وديكور داخلي" },
      { id: "construction-tiling", name: "بلاط وسيراميك" },
      { id: "construction-painting", name: "دهان وبوية" },
      { id: "construction-gypsum", name: "جبس وأسقف" },
      { id: "construction-aluminum", name: "ألمنيوم وزجاج" },
      { id: "construction-wood", name: "نجارة وأبواب" },
      { id: "construction-marble", name: "رخام وحجر" }
    ]},
    { id: "ac", name: "تكييف وتبريد", icon: "❄️", color: "#0EA5E9", bg: "#F0F9FF", count: 220, parent: null, subcategories: [
      { id: "ac-install", name: "تركيب مكيفات" },
      { id: "ac-maintenance", name: "صيانة وغاز" },
      { id: "ac-central", name: "تكييف مركزي" }
    ]},
    { id: "cleaners", name: "تنظيف وعمالة", icon: "🧹", color: "#10B981", bg: "#F0FDF4", count: 285, parent: null, subcategories: [
      { id: "clean-home", name: "تنظيف منازل" },
      { id: "clean-offices", name: "تنظيف مكاتب وشركات" },
      { id: "clean-sofa", name: "غسيل كنب وسجاد" },
      { id: "clean-tanks", name: "تنظيف خزانات مياه" },
      { id: "clean-windows", name: "تنظيف واجهات وزجاج" }
    ]},
    { id: "pest-control", name: "مكافحة حشرات", icon: "🐛", color: "#EF4444", bg: "#FEF2F2", count: 118, parent: null, subcategories: [] },
    { id: "furniture", name: "أثاث ونقل عفش", icon: "🛋️", color: "#F59E0B", bg: "#FFFBEB", count: 165, parent: null, subcategories: [
      { id: "furniture-move", name: "نقل عفش" },
      { id: "furniture-make", name: "تصنيع أثاث" },
      { id: "furniture-fix", name: "إصلاح أثاث" },
      { id: "furniture-curtains", name: "ستائر وانتريهات" }
    ]},
    { id: "landscaping", name: "حدائق ومسابح", icon: "🌿", color: "#059669", bg: "#F0FDF4", count: 92, parent: null, subcategories: [
      { id: "land-garden", name: "تنسيق حدائق" },
      { id: "land-pool", name: "مسابح" },
      { id: "land-irrigation", name: "ري أوتوماتيكي" }
    ]},
    { id: "elevators", name: "مصاعد وأبواب كهربائية", icon: "🛗", color: "#6366F1", bg: "#EEF2FF", count: 55, parent: null, subcategories: [] },

    // ===== السيارات =====
    { id: "mechanics", name: "ميكانيك سيارات", icon: "🚗", color: "#374151", bg: "#F9FAFB", count: 215, parent: null, subcategories: [
      { id: "mech-general", name: "ميكانيك عام" },
      { id: "mech-electric", name: "كهرباء سيارات" },
      { id: "mech-tires", name: "دواليب وكفرات" },
      { id: "mech-paint", name: "سمكرة ودهان" },
      { id: "mech-ac", name: "تكييف سيارات" },
      { id: "mech-windows", name: "زجاج سيارات" },
      { id: "mech-periodic", name: "فحص دوري" }
    ]},
    { id: "car-wash", name: "غسيل سيارات", icon: "🚿", color: "#0EA5E9", bg: "#F0F9FF", count: 310, parent: null, subcategories: [
      { id: "carwash-regular", name: "غسيل عادي" },
      { id: "carwash-detailing", name: "ديتيلينج وبوليش" },
      { id: "carwash-mobile", name: "غسيل متنقل" }
    ]},
    { id: "car-rental", name: "تأجير سيارات", icon: "🔑", color: "#8B5CF6", bg: "#F5F3FF", count: 88, parent: null, subcategories: [] },
    { id: "towing", name: "سطحة ونقل سيارات", icon: "🚛", color: "#374151", bg: "#F9FAFB", count: 72, parent: null, subcategories: [] },

    // ===== التجميل والعناية =====
    { id: "barbers", name: "حلاقون وصالونات", icon: "✂️", color: "#EC4899", bg: "#FDF2F8", count: 390, parent: null, subcategories: [
      { id: "barber-men", name: "حلاقة رجالية" },
      { id: "barber-women", name: "صالون سيدات" },
      { id: "barber-kids", name: "حلاقة أطفال" },
      { id: "barber-makeup", name: "مكياج وتجميل" },
      { id: "barber-nail", name: "مناكير وباديكير" },
      { id: "barber-henna", name: "حناء وزينة عرائس" },
      { id: "barber-massage", name: "مساج وسبا" },
      { id: "barber-laser", name: "إزالة شعر بالليزر" }
    ]},

    // ===== الغذاء والضيافة =====
    { id: "restaurants", name: "مطاعم وكافيهات", icon: "🍽️", color: "#EF4444", bg: "#FEF2F2", count: 620, parent: null, subcategories: [
      { id: "rest-jordanian", name: "مطبخ أردني" },
      { id: "rest-grills", name: "مشاوي ومطاعم لحوم" },
      { id: "rest-pizza", name: "بيتزا وباستا" },
      { id: "rest-seafood", name: "مأكولات بحرية" },
      { id: "rest-sushi", name: "سوشي وآسيوي" },
      { id: "rest-sandwiches", name: "سندويشات وفاست فود" },
      { id: "rest-sweets", name: "حلويات وكيك" },
      { id: "rest-cafe", name: "كافيهات وقهوة" },
      { id: "rest-juices", name: "عصائر وآيس كريم" },
      { id: "rest-catering", name: "كيترينج وضيافة" }
    ]},
    { id: "bakery", name: "مخابز وحلويات", icon: "🍞", color: "#F59E0B", bg: "#FFFBEB", count: 275, parent: null, subcategories: [
      { id: "bakery-bread", name: "مخابز وخبز" },
      { id: "bakery-sweets", name: "حلويات شرقية" },
      { id: "bakery-cakes", name: "كيك وتورتات" },
      { id: "bakery-chocolate", name: "شوكولاتة وهدايا" }
    ]},
    { id: "grocery", name: "بقالة وسوبرماركت", icon: "🛒", color: "#059669", bg: "#F0FDF4", count: 480, parent: null, subcategories: [] },
    { id: "water-delivery", name: "توصيل مياه وغاز", icon: "💧", color: "#0EA5E9", bg: "#F0F9FF", count: 195, parent: null, subcategories: [] },

    // ===== التقنية =====
    { id: "tech-repair", name: "صيانة أجهزة إلكترونية", icon: "💻", color: "#6366F1", bg: "#EEF2FF", count: 310, parent: null, subcategories: [
      { id: "tech-mobile", name: "صيانة موبايلات" },
      { id: "tech-laptop", name: "صيانة لابتوب وكمبيوتر" },
      { id: "tech-tv", name: "صيانة شاشات وتلفاز" },
      { id: "tech-appliances", name: "صيانة أجهزة منزلية" },
      { id: "tech-printers", name: "طابعات وتصوير" }
    ]},
    { id: "designers", name: "تصميم وبرمجة", icon: "🎨", color: "#8B5CF6", bg: "#F5F3FF", count: 145, parent: null, subcategories: [
      { id: "design-graphic", name: "تصميم جرافيك" },
      { id: "design-web", name: "تطوير مواقع" },
      { id: "design-app", name: "تطبيقات موبايل" },
      { id: "design-social", name: "إدارة سوشيال ميديا" },
      { id: "design-video", name: "مونتاج وإنتاج فيديو" },
      { id: "design-photo", name: "تصوير فوتوغرافي" },
      { id: "design-3d", name: "تصميم ثلاثي الأبعاد" }
    ]},
    { id: "networks", name: "شبكات وأنظمة", icon: "🌐", color: "#0EA5E9", bg: "#F0F9FF", count: 95, parent: null, subcategories: [
      { id: "net-install", name: "تركيب شبكات وإنترنت" },
      { id: "net-cameras", name: "كاميرات مراقبة" },
      { id: "net-access", name: "أنظمة دخول وحضور" }
    ]},

    // ===== العقارات =====
    { id: "real-estate", name: "عقارات", icon: "🏠", color: "#78716C", bg: "#F5F5F4", count: 380, parent: null, subcategories: [
      { id: "re-sale", name: "بيع وشراء عقارات" },
      { id: "re-rent", name: "تأجير شقق وفلل" },
      { id: "re-commercial", name: "عقارات تجارية" },
      { id: "re-evaluate", name: "تقييم عقاري" }
    ]},
    { id: "interior-design", name: "ديكور وتصميم داخلي", icon: "🛋️", color: "#EC4899", bg: "#FDF2F8", count: 115, parent: null, subcategories: [] },
    { id: "architecture", name: "هندسة ومكاتب استشارية", icon: "📐", color: "#6366F1", bg: "#EEF2FF", count: 88, parent: null, subcategories: [
      { id: "arch-design", name: "تصميم معماري" },
      { id: "arch-structural", name: "هندسة إنشائية" },
      { id: "arch-survey", name: "مساحة وتخطيط" }
    ]},

    // ===== الحيوانات الأليفة =====
    { id: "vets", name: "أطباء بيطريون", icon: "🐾", color: "#F59E0B", bg: "#FFFBEB", count: 95, parent: null, subcategories: [
      { id: "vet-general", name: "طب بيطري عام" },
      { id: "vet-grooming", name: "تجميل حيوانات" },
      { id: "vet-hotel", name: "فندق حيوانات" }
    ]},
    { id: "pet-supplies", name: "متاجر حيوانات أليفة", icon: "🐕", color: "#10B981", bg: "#F0FDF4", count: 72, parent: null, subcategories: [] },

    // ===== النقل والشحن =====
    { id: "transport", name: "نقل وشحن", icon: "🚚", color: "#374151", bg: "#F9FAFB", count: 195, parent: null, subcategories: [
      { id: "transport-delivery", name: "توصيل وشحن داخلي" },
      { id: "transport-taxi", name: "تاكسي وكريم" },
      { id: "transport-bus", name: "باصات ورحلات" },
      { id: "transport-airport", name: "نقل مطار" }
    ]},

    // ===== الحفلات والمناسبات =====
    { id: "events", name: "مناسبات وحفلات", icon: "🎉", color: "#EC4899", bg: "#FDF2F8", count: 155, parent: null, subcategories: [
      { id: "event-dj", name: "دي جي وموسيقى" },
      { id: "event-photo", name: "تصوير أفراح" },
      { id: "event-decor", name: "زينة وديكور مناسبات" },
      { id: "event-catering", name: "ضيافة وكيترينج" },
      { id: "event-hall", name: "قاعات أفراح" },
      { id: "event-kids", name: "ترفيه أطفال" }
    ]},

    // ===== متفرقة =====
    { id: "laundry", name: "مغاسل وتنظيف ملابس", icon: "👕", color: "#0EA5E9", bg: "#F0F9FF", count: 215, parent: null, subcategories: [] },
    { id: "tailors", name: "خياطة وتفصيل", icon: "🧵", color: "#8B5CF6", bg: "#F5F3FF", count: 130, parent: null, subcategories: [] },
    { id: "printing", name: "طباعة ولافتات", icon: "🖨️", color: "#374151", bg: "#F9FAFB", count: 165, parent: null, subcategories: [] },
    { id: "security", name: "حراسة وأمن", icon: "👮", color: "#1D6EBF", bg: "#EFF6FF", count: 55, parent: null, subcategories: [] },
    { id: "translation", name: "ترجمة ولغات", icon: "🌍", color: "#059669", bg: "#F0FDF4", count: 88, parent: null, subcategories: [] },
    { id: "hr", name: "استقدام وعمالة منزلية", icon: "🧑‍💼", color: "#6366F1", bg: "#EEF2FF", count: 72, parent: null, subcategories: [] },
    { id: "insurance", name: "تأمين وخدمات حكومية", icon: "📋", color: "#374151", bg: "#F9FAFB", count: 95, parent: null, subcategories: [] }
  ],

  governorates: [
    { id: "amman", name: "عمان", areas: [
      { id: "abdali", name: "العبدلي" },
      { id: "sweifiyyeh", name: "الصويفية" },
      { id: "sweifeh", name: "صويلح" },
      { id: "abu-nusair", name: "أبو نصير" },
      { id: "jubeiha", name: "الجبيهة" },
      { id: "marka", name: "ماركا" },
      { id: "shmeisani", name: "الشميساني" },
      { id: "jabal-hussein", name: "جبل الحسين" },
      { id: "rabieh", name: "الرابية" },
      { id: "khalda", name: "خلدا" },
      { id: "marj-al-hamam", name: "مرج الحمام" },
      { id: "badr", name: "بدر" },
      { id: "tla-ali", name: "تلاع العلي" },
      { id: "gardens", name: "الجاردنز" },
      { id: "medina-munawwara", name: "شارع المدينة المنورة" },
      { id: "university-st", name: "شارع الجامعة" },
      { id: "jabal-amman", name: "جبل عمان" },
      { id: "jabal-webdeh", name: "جبل اللويبدة" },
      { id: "jabal-nadhif", name: "جبل النظيف" },
      { id: "jabal-taj", name: "جبل التاج" },
      { id: "jabal-mango", name: "جبل المنكوبين" },
      { id: "hashmi-shamali", name: "الهاشمي الشمالي" },
      { id: "hashmi-janubi", name: "الهاشمي الجنوبي" },
      { id: "nuzha", name: "النزهة" },
      { id: "naser", name: "ناصر" },
      { id: "rusaifa", name: "الرصيفة" },
      { id: "sahab", name: "سحاب" },
      { id: "ain-al-basha", name: "عين الباشا" },
      { id: "wadi-seer", name: "وادي السير" },
      { id: "naour", name: "ناعور" },
      { id: "muwaqqar", name: "الموقر" },
      { id: "qastal", name: "القسطل" },
      { id: "jiza", name: "الجيزة" },
      { id: "Airport-road", name: "طريق المطار" },
      { id: "queen-alia", name: "منطقة المطار" },
      { id: "zarqa-highway", name: "طريق الزرقاء" },
      { id: "salt-road", name: "طريق السلط" },
      { id: "yaduda", name: "يادودة" },
      { id: "umm-nuwara", name: "أم نوارة" },
      { id: "bunayyat", name: "البنيات" },
      { id: "duwaileh", name: "الدويلعة" },
      { id: "muwaqar", name: "المويجر" },
      { id: "fuheis", name: "الفحيص" },
      { id: "sweileh", name: "صويلح" },
      { id: "khirbet-sooq", name: "خربة سوق" },
      { id: "basman", name: "الباسمة" },
      { id: "sport-city", name: "المدينة الرياضية" },
      { id: "fourth-circle", name: "الدوار الرابع" },
      { id: "fifth-circle", name: "الدوار الخامس" },
      { id: "sixth-circle", name: "الدوار السادس" },
      { id: "seventh-circle", name: "الدوار السابع" },
      { id: "eighth-circle", name: "الدوار الثامن" },
      { id: "parliament-st", name: "شارع البرلمان" },
      { id: "rainbow-st", name: "شارع الرينبو" },
      { id: "mecca-st", name: "شارع مكة" },
      { id: "queen-rania-st", name: "شارع الملكة رانيا" },
      { id: "zahran-st", name: "شارع الزهران" },
      { id: "istiklal-st", name: "شارع الاستقلال" },
      { id: "hussein-camps", name: "مخيم الحسين" },
      { id: "wehdat", name: "وحدات" },
      { id: "khraibet-sooq", name: "خريبة السوق" },
      { id: "abu-alanda", name: "أبو علندا" },
      { id: "judeidet-artouz", name: "الجويدة" },
      { id: "ain-ghazal", name: "عين غزال" },
      { id: "marqa", name: "مرقا" },
      { id: "yaduda2", name: "خلدا الجنوبية" },
      { id: "umm-uthaina", name: "أم أذينة" },
      { id: "umm-summaq", name: "أم السماق" }
    ]},
    { id: "irbid", name: "إربد", areas: [] },
    { id: "zarqa", name: "الزرقاء", areas: [] },
    { id: "aqaba", name: "العقبة", areas: [] },
    { id: "jerash", name: "جرش", areas: [] },
    { id: "ajloun", name: "عجلون", areas: [] },
    { id: "salt", name: "السلط", areas: [] },
    { id: "karak", name: "الكرك", areas: [] },
    { id: "maan", name: "معان", areas: [] },
    { id: "tafilah", name: "الطفيلة", areas: [] },
    { id: "mafraq", name: "المفرق", areas: [] },
    { id: "madaba", name: "مادبا", areas: [] }
  ]
};

/* ===== HELPER FUNCTIONS ===== */

function stars(rating, size = 16) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let html = `<div class="stars-row">`;
  for (let i = 1; i <= 5; i++) {
    const color = i <= full ? '#F59E0B' : (i === full + 1 && half ? '#F59E0B' : '#E5E7EB');
    const opacity = i === full + 1 && half ? '0.5' : '1';
    html += `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="${color}" style="opacity:${opacity}"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
  }
  html += `</div>`;
  return html;
}

function ratingColor(r) {
  if (r >= 4.5) return '#059669';
  if (r >= 4.0) return '#10B981';
  if (r >= 3.5) return '#F59E0B';
  if (r >= 2.5) return '#F97316';
  return '#EF4444';
}

function businessCard(b) {
  const cat = DB.categories.find(c => c.id === b.category) || {};
  const gov = DB.governorates.find(g => g.id === b.governorate) || {};
  const areaName = b.area ? (gov.areas || []).find(a => a.id === b.area)?.name || b.area : '';
  return `
    <a class="biz-card" href="business.html?id=${b.id}">
      <div class="biz-card-top">
        <div class="biz-avatar" style="background:${b.color}">${b.avatar}</div>
        <div class="biz-info">
          <div class="biz-name">${b.name}</div>
          <div class="biz-specialty">${b.specialty}</div>
          <div class="biz-rating">
            ${stars(b.rating, 14)}
            <span class="biz-score" style="color:${ratingColor(b.rating)}">${b.rating}</span>
            <span class="biz-count">(${b.reviewCount} تقييم)</span>
          </div>
        </div>
        ${b.verified ? `<div class="verified-badge"><svg width="12" height="12" viewBox="0 0 20 20" fill="#1D6EBF"><path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg><span>موثق</span></div>` : ''}
      </div>
      <div class="biz-location">
        <svg width="14" height="14" viewBox="0 0 20 20" fill="#9CA3AF"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
        <span>${gov.name || b.governorate}${areaName ? '، ' + areaName : ''}</span>
        ${cat.icon ? `<span style="margin-right:8px">${cat.icon} ${cat.name}</span>` : ''}
      </div>
    </a>`;
}

function resultCard(b) {
  const cat = DB.categories.find(c => c.id === b.category) || {};
  const gov = DB.governorates.find(g => g.id === b.governorate) || {};
  const areaName = b.area ? (gov.areas || []).find(a => a.id === b.area)?.name || '' : '';
  const topReview = b.reviews.find(r => r.status === 'approved');
  return `
    <a class="result-card" href="business.html?id=${b.id}">
      <div class="result-avatar" style="background:${b.color}">${b.avatar}</div>
      <div class="result-body">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <div class="result-name">${b.name}</div>
          ${b.verified ? `<div class="verified-badge"><svg width="12" height="12" viewBox="0 0 20 20" fill="#1D6EBF"><path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg><span>موثق</span></div>` : ''}
          ${b.premium ? `<div class="badge badge-verified">⭐ مميز</div>` : ''}
        </div>
        <div class="result-specialty">${b.specialty}</div>
        <div class="biz-rating" style="margin-bottom:8px">
          ${stars(b.rating, 15)}
          <span class="biz-score" style="color:${ratingColor(b.rating)}">${b.rating}</span>
          <span class="biz-count">(${b.reviewCount} تقييم)</span>
        </div>
        ${topReview ? `<div style="font-size:13px;color:#6B7280;font-style:italic;margin-bottom:8px">"${topReview.text.slice(0,90)}…"</div>` : ''}
        <div class="result-footer">
          <div class="result-location"><svg width="14" height="14" viewBox="0 0 20 20" fill="#9CA3AF"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>${gov.name || ''}${areaName ? '، ' + areaName : ''}</div>
          ${cat.icon ? `<div class="result-tag">${cat.icon} ${cat.name}</div>` : ''}
        </div>
      </div>
    </a>`;
}

function getCategory(id) { return DB.categories.find(c => c.id === id); }
function getBusiness(id) { return DB.businesses.find(b => b.id === parseInt(id)); }
function getGovernorate(id) { return DB.governorates.find(g => g.id === id); }

function searchBusinesses(query, gov, category) {
  return DB.businesses.filter(b => {
    const q = query.toLowerCase();
    const matchQ = !q || b.name.includes(q) || b.specialty.includes(q) || b.category.includes(q) || (getCategory(b.category)?.name || '').includes(q);
    const matchG = !gov || b.governorate === gov;
    const matchC = !category || b.category === category;
    return matchQ && matchG && matchC;
  });
}

function timeAgo(dateStr) {
  const d = new Date(dateStr), now = new Date();
  const diff = Math.floor((now - d) / 86400000);
  if (diff === 0) return 'اليوم';
  if (diff === 1) return 'أمس';
  if (diff < 7) return `قبل ${diff} أيام`;
  if (diff < 30) return `قبل ${Math.floor(diff/7)} أسابيع`;
  return `قبل ${Math.floor(diff/30)} أشهر`;
}

function proofLabel(type) {
  const map = { photo: '📷 صورة إثبات', invoice: '🧾 فاتورة', video: '🎬 فيديو' };
  return map[type] || '📎 إثبات';
}

function showToast(msg, duration = 3000) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), duration);
}
