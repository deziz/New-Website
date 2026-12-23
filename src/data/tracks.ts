export interface StepItem {
  id: string;
  titleAr: string;
  titleEn: string;
  provider: string;
  duration: string;
  courseLang: string;
  costDetailAr: string;
  certificateNoteAr: string;
  url: string;
  actionTipAr: string;
}

export interface GlossaryTerm {
  en: string;
  ar: string;
  fr: string;
}

export interface Track {
  slug: string;
  badgeAr: string;
  titleAr: string;
  subtitleAr: string;
  levelAr: string;
  totalHours: string;
  verifiedDate: string;
  outcomeAr: string;
  steps: StepItem[];
  glossary: GlossaryTerm[];
}

export const TRACKS: Track[] = [
  {
    slug: "ai-fluency",
    badgeAr: "الأكثر طلباً",
    titleAr: "الذكاء الاصطناعي العملي لغير المبرمجين",
    subtitleAr:
      "مسار تطبيقي ينقلك من فهم أساسيات الذكاء الاصطناعي التوليدي إلى استخدامه باحترافية في العمل الحر والشركات.",
    levelAr: "مبتدئ",
    totalHours: "6 ساعات",
    verifiedDate: "ديسمبر 2026",
    outcomeAr: "القدرة على تصميم أوامر احترافية (Prompts)، أتمتة مهام العمل اليومية، وإضافة شهادة موثقة لملفك على LinkedIn.",
    steps: [
      {
        id: "ai-1",
        titleAr: "مقدمة في الذكاء الاصطناعي التوليدي",
        titleEn: "Introduction to Generative AI",
        provider: "Google Cloud Skills Boost",
        duration: "ساعة واحدة",
        courseLang: "الإنجليزية",
        costDetailAr: "الدورة مجانية 100% + شارة مهارات رقمية مجانية",
        certificateNoteAr: "تمنحك شارة Google Cloud Skill Badge قابلة للمشاركة.",
        url: "https://www.cloudskillsboost.google/",
        actionTipAr: "ركّز على الفرق بين النماذج اللغوية الكبيرة (LLMs) والبحث التقليدي."
      },
      {
        id: "ai-2",
        titleAr: "إتقان التعاون مع الذكاء الاصطناعي (إطار 4D)",
        titleEn: "AI Fluency: Framework and Foundations",
        provider: "Anthropic (Claude Academy)",
        duration: "4 ساعات",
        courseLang: "الإنجليزية",
        costDetailAr: "الدورة مجانية + شهادة إتمام مجانية",
        certificateNoteAr: "شهادة إتمام رسمية من Anthropic عند إنهاء الدروس بحساب مجاني.",
        url: "https://academy.claude.com/",
        actionTipAr: "تعلّم إطار التفويض والتحقق (Delegation & Discernment) لتجنب أخطاء الذكاء الاصطناعي."
      },
      {
        id: "ai-3",
        titleAr: "تطبيق عملي: بناء حزمة إنتاجية لسوق العمل",
        titleEn: "Applied Portfolio Mini-Project",
        provider: "مشروع تطبيقي (مسار)",
        duration: "ساعة واحدة",
        courseLang: "العربية / الإنجليزية",
        costDetailAr: "تطبيق ذاتي مجاني",
        certificateNoteAr: "تضيفه كـ 'مشروع عملي' في سيرتك الذاتية.",
        url: "https://www.linkedin.com/",
        actionTipAr: "أنشئ 3 قوالب أوامر (Prompts) مخصصة لمجالك: تلخيص التقارير، صياغة البريد المهني، وتحليل البيانات."
      }
    ],
    glossary: [
      { en: "Generative AI", ar: "الذكاء الاصطناعي التوليدي", fr: "IA générative" },
      { en: "Prompt Engineering", ar: "هندسة الأوامر", fr: "Ingénierie de requête" },
      { en: "Large Language Model (LLM)", ar: "نموذج لغوي كبير", fr: "Grand modèle de langage" },
      { en: "Hallucination", ar: "هلوسة النموذج (معلومات مختلقة)", fr: "Hallucination" }
    ]
  },
  {
    slug: "cybersecurity-starter",
    badgeAr: "متاح بالعربية والفرنسية",
    titleAr: "مدخل إلى الأمن السيبراني وحماية البيانات",
    subtitleAr:
      "أفضل نقطة انطلاق معتمدة للدخول إلى مجال الأمن السيبراني والدعم التقني بدون خلفية برمجية مسبقة.",
    levelAr: "مبتدئ",
    totalHours: "6 ساعات",
    verifiedDate: "ديسمبر 2026",
    outcomeAr: "فهم الثغرات الشائعة، حماية الشبكات، والحصول على شارة Credly رقمية معتمدة من Cisco.",
    steps: [
      {
        id: "cyber-1",
        titleAr: "مقدمة في الأمن السيبراني",
        titleEn: "Introduction to Cybersecurity",
        provider: "Cisco Networking Academy",
        duration: "6 ساعات",
        courseLang: "الإنجليزية / العربية / الفرنسية",
        costDetailAr: "الدورة مجانية + شارة Credly مجانية",
        certificateNoteAr: "تنبيه مهم: الشارة الرقمية مجانية، أما امتحان الشهادة المهنية المتقدمة (CCST) فهو مدفوع.",
        url: "https://www.netacad.com/",
        actionTipAr: "إذا كانت الإنجليزية صعبة عليك، ابدأ بالنسخة الفرنسية أو العربية ثم راجع المصطلحات الإنجليزية هنا."
      },
      {
        id: "cyber-2",
        titleAr: "توثيق الشارة الرقمية على LinkedIn",
        titleEn: "Credly Badge Verification",
        provider: "Credly / LinkedIn",
        duration: "20 دقيقة",
        courseLang: "الإنجليزية",
        costDetailAr: "مجاني",
        certificateNoteAr: "يربط الشارة مباشرة بسجل Cisco الرسمي ليتحقق منها أرباب العمل.",
        url: "https://www.credly.com/",
        actionTipAr: "أضف الشارة في قسم Licenses & Certifications مع رابط التحقق المباشر."
      }
    ],
    glossary: [
      { en: "Phishing", ar: "التصيد الاحتيالي", fr: "Hameçonnage" },
      { en: "Malware", ar: "البرمجيات الخبيثة", fr: "Logiciel malveillant" },
      { en: "Firewall", ar: "جدار الحماية", fr: "Pare-feu" },
      { en: "Vulnerability", ar: "ثغرة أمنية", fr: "Vulnérabilité" }
    ]
  },
  {
    slug: "un-sustainability",
    badgeAr: "فرص دولية ومنظمات",
    titleAr: "مسار المنظمات الدولية والتنمية المستدامة",
    subtitleAr:
      "مسار موجه لخريجي الاقتصاد والقانون والعلوم الإنسانية الراغبين في التقديم لتدريب الأمم المتحدة والمنظمات غير الحكومية.",
    levelAr: "مبتدئ - متوسط",
    totalHours: "8 ساعات",
    verifiedDate: "ديسمبر 2026",
    outcomeAr: "امتلاك شهادات أممية في ملفك وتجهيز ملف الترشح لبرامج التطوع والتدريب عن بُعد.",
    steps: [
      {
        id: "un-1",
        titleAr: "تغير المناخ: من التعلم إلى العمل",
        titleEn: "Climate Change: From Learning to Action",
        provider: "UNITAR / UN CC:Learn",
        duration: "8 ساعات",
        courseLang: "الإنجليزية / الفرنسية",
        costDetailAr: "الدورة مجانية (تحقق من رسوم الشهادة لبعض الدورات المتخصصة)",
        certificateNoteAr: "الدورات الأساسية في UN CC:Learn تمنح شهادة رقمية مجانية بعد اجتياز الاختبار.",
        url: "https://unccelearn.org/",
        actionTipAr: "احتفظ بنسخة PDF من الشهادة؛ المنظمات الدولية تطلب إرفاقها في استمارات التقديم."
      },
      {
        id: "un-2",
        titleAr: "التسجيل في التطوع الأممي عن بُعد",
        titleEn: "UN Online Volunteering",
        provider: "UN Volunteers (UNV)",
        duration: "ساعة واحدة",
        courseLang: "الإنجليزية / الفرنسية / العربية",
        costDetailAr: "مجاني 100%",
        certificateNoteAr: "يمنحك خبرة دولية حقيقية وشهادة مشاركة رسمية من وكالات الأمم المتحدة.",
        url: "https://www.onlinevolunteering.org/",
        actionTipAr: "ابحث عن مهام الترجمة (العربية/الفرنسية/الإنجليزية) أو البحث أو التصميم كخطوة أولى."
      }
    ],
    glossary: [
      { en: "SDGs (Sustainable Development Goals)", ar: "أهداف التنمية المستدامة", fr: "ODD (Objectifs de développement durable)" },
      { en: "Mitigation", ar: "التخفيف من آثار التغير", fr: "Atténuation" },
      { en: "Fellowship", ar: "زمالة مهنية/بحثية", fr: "Bourse / Programme de bourses" },
      { en: "Terms of Reference (ToR)", ar: "الاختصاصات المرجعية للمهمة", fr: "Termes de référence" }
    ]
  }
];
