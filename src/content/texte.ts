// Alle Texte der Startseite an einem Ort. Jede Sprache hat dieselben Felder.
export type Lang = 'de' | 'en' | 'ar';
export const langs: Lang[] = ['de', 'en', 'ar'];
export const pfad: Record<Lang, string> = { de: '/', en: '/en/', ar: '/ar/' };

const de = {
  name: ['Yusef', 'Bach'],
  nameZwei: 'يوسف الباش',
  titel: 'Yusef Bach | AI Developer in Hannover',
  beschreibung:
    'Yusef Bach arbeitet als Werkstudent AI Developer bei der HDI Group und studiert Angewandte Informatik in Hannover. Schwerpunkte: KI-Agenten, Automatisierung und Governance.',
  jobTitle: 'AI Developer (Werkstudent)',
  skip: 'Zum Inhalt springen',
  navLabel: 'Hauptnavigation',
  sprachLabel: 'Sprache',
  menue: 'Menü',
  nav: { arbeit: 'Arbeit', projekte: 'Projekte', gedanken: 'Gedanken', weg: 'Werdegang', kontakt: 'Kontakt' },
  hero: {
    satz: 'Ich baue Systeme, in denen KI-⁠Agenten ganze Prozesse übernehmen.',
    rolle: 'AI Developer (Werkstudent) bei der HDI Group. Informatikstudent in Hannover.',
    cta: 'Zeig mir, wie',
    cv: 'Lebenslauf',
    foto: 'Porträt von Yusef Bach',
  },
  arbeit: {
    h: 'Ein Agent ist schnell gebaut. Das System dahinter nicht.',
    beispiel: 'Vereinfacht gezeigt. Interne Details bleiben intern.',
    schritte: [
      {
        t: 'Erst ist da ein Agent.',
        d: 'Er beantwortet Fragen. Das ist nützlich, verändert allein aber noch keinen Ablauf.',
      },
      {
        t: 'Dann arbeiten mehrere zusammen.',
        d: 'Einer sammelt, einer bewertet, einer erledigt. Jeder kann eine Sache richtig gut.',
      },
      {
        t: 'Automatisierung verbindet alles.',
        d: 'Apps, Daten und Abläufe greifen ineinander. Vieles passiert im Hintergrund, ohne einen einzigen Klick.',
      },
      {
        t: 'Und Governance hält es sicher.',
        d: 'Rechte, getrennte Umgebungen und ein Protokoll für jeden Schritt. Wichtiges entscheidet ein Mensch.',
      },
    ],
    szene: {
      frage: 'Kannst du mir helfen?',
      antwort: 'Klar, ich schaue nach.',
      agenten: ['Sammelt', 'Bewertet', 'Erledigt'],
      systeme: ['Apps', 'Daten', 'Abläufe'],
      schutz: 'Regeln, Rechte, Protokoll',
    },
    laut: 'Bei HDI arbeite ich an KI-⁠Agenten, an der Automatisierung dahinter und an der Governance, die alles sicher hält. Und ich helfe Kolleginnen und Kollegen, eigene Lösungen zu bauen.',
    werkzeuge:
      'Meine Werkzeuge: Copilot Studio, Power Apps, Power Automate, Dataverse und SharePoint. In Azure arbeite ich mich gerade tiefer ein.',
  },
  projekte: {
    h: 'Selbst gebaut',
    code: 'Code ansehen',
    bild: 'Bildschirmfoto von',
    studynexus: {
      z: '2026, in Entwicklung',
      d: 'Noten, Fristen und Studienplan in einer App, gerechnet nach der echten Prüfungsordnung. Den Code schreibt größtenteils KI. Architektur, Regeln und Freigabe kommen von mir.',
      s: 'Next.js, FastAPI, PostgreSQL, Docker',
    },
    phishing: {
      z: '2025, Note 1,0',
      d: 'Ein Lernspiel gegen gefälschte E-⁠Mails, allein in Java entwickelt. Probier es hier in klein aus.',
      s: 'Java, Swing, MVC',
    },
    paper: {
      z: '2026, Seminararbeit zu zweit',
      frage: 'Kann KI Software ganz allein testen?',
      d: 'Noch nicht. Mein Teil der Arbeit zeigt, was Sprachmodelle beim Testen schon können und woran sie in großen Projekten scheitern.',
    },
    spiel: {
      von: 'Von',
      echt: 'Echt',
      falsch: 'Fälschung',
      weiter: 'Nächste E-⁠Mail',
      nochmal: 'Noch einmal',
      richtig: 'Richtig.',
      daneben: 'Leider nein.',
      ergebnis: 'von 3 erkannt',
      mails: [
        {
          v: 'service@paket-nachzahlung.example',
          b: 'Ihr Paket wartet!',
          t: 'Zahlen Sie innerhalb von 2 Stunden 1,99 €, sonst geht die Sendung zurück.',
          f: true,
          w: 'Zeitdruck und ein kleiner Betrag: eine typische Falle.',
        },
        {
          v: 'bibliothek@hochschule.example',
          b: 'Deine Ausleihe endet am Freitag',
          t: 'Du kannst das Buch wie immer in deinem Bibliothekskonto verlängern.',
          f: false,
          w: 'Kein Link, kein Druck, nur eine Erinnerung.',
        },
        {
          v: 'it-support@firma-1ogin.example',
          b: 'Dein Passwort läuft heute ab',
          t: 'Bestätige hier dein altes Passwort, damit dein Konto aktiv bleibt.',
          f: true,
          w: 'Im Absender steht eine 1 statt eines l. Und niemand fragt per E-⁠Mail nach deinem Passwort.',
        },
      ],
    },
  },
  gedanken: {
    h: 'Gedanken',
  },
  weg: {
    h: 'Mein Weg',
    liste: [
      {
        z: 'seit 06/2026',
        o: 'HDI Group',
        r: 'AI Developer (Werkstudent)',
        x: 'Spot on Award 2026 für mein Engagement im Team',
      },
      { z: 'seit 08/2024', o: 'Hochschule Hannover', r: 'B.Sc. Angewandte Informatik, 5. Semester', x: '' },
      { z: '2022 bis 2023', o: 'DOC-Computer GmbH', r: 'Jahrespraktikum in der IT-Systemintegration', x: '' },
      {
        z: '2021 bis 2023',
        o: 'Community-Softwareprojekt',
        r: 'Mehrspielersystem mit mehreren hundert aktiven Nutzern entwickelt und betrieben',
        x: '',
      },
    ],
    sprachen: 'Ich spreche Deutsch und Arabisch als Muttersprachen und fließend Englisch (C1).',
  },
  kontakt: {
    h: 'Schreib mir.',
    p: 'Zu einer Stelle, einem Projekt oder einer Idee. Auf Deutsch, Englisch oder Arabisch.',
    bot: 'Oder frag erst meinen Assistenten',
  },
  chat: {
    knopf: 'Frag mich was',
    h: 'Yusefs Assistent',
    status: 'KI, antwortet meist in Sekunden',
    info: 'Die KI kann sich irren. Bitte keine persönlichen Daten eingeben.',
    start: 'Hallo! Ich kenne Yusefs Werdegang und seine Projekte. Was möchtest du wissen?',
    fragen: ['Was macht Yusef bei HDI?', 'Welche Projekte gibt es?', 'Wo will er beruflich hin?'],
    feld: 'Deine Frage',
    senden: 'Senden',
    zu: 'Schließen',
    denkt: 'Antwort wird geschrieben',
    fehler: 'Das hat gerade nicht geklappt. Versuch es bitte noch einmal oder schreib an kontakt@yusefbach.de.',
    limit: 'Das waren viele Fragen auf einmal. Bitte warte ein paar Minuten.',
  },
  fuss: { impressum: 'Impressum', datenschutz: 'Datenschutz' },
};
export type Texte = typeof de;

const en: Texte = {
  name: ['Yusef', 'Bach'],
  nameZwei: 'يوسف الباش',
  titel: 'Yusef Bach | AI Developer in Hanover, Germany',
  beschreibung:
    'Yusef Bach is a working student AI Developer at HDI Group and studies Applied Computer Science in Hanover, Germany. Focus: AI agents, automation and governance.',
  jobTitle: 'AI Developer (working student)',
  skip: 'Skip to content',
  navLabel: 'Main navigation',
  sprachLabel: 'Language',
  menue: 'Menu',
  nav: { arbeit: 'Work', projekte: 'Projects', gedanken: 'Thoughts', weg: 'Background', kontakt: 'Contact' },
  hero: {
    satz: 'I build systems where AI agents run entire processes.',
    rolle: 'AI Developer (working student) at HDI Group. Computer science student in Hanover, Germany.',
    cta: 'Show me how',
    cv: 'CV',
    foto: 'Portrait of Yusef Bach',
  },
  arbeit: {
    h: 'An agent is quick to build. The system behind it is not.',
    beispiel: 'Shown in simplified form. Internal details stay internal.',
    schritte: [
      {
        t: 'It starts with one agent.',
        d: 'It answers questions. That is useful, but on its own it does not change how work gets done.',
      },
      {
        t: 'Then several work together.',
        d: 'One collects, one assesses, one gets it done. Each is really good at one thing.',
      },
      {
        t: 'Automation connects everything.',
        d: 'Apps, data and workflows fit together. A lot happens in the background without a single click.',
      },
      {
        t: 'And governance keeps it safe.',
        d: 'Permissions, separate environments and a log of every step. People make the important decisions.',
      },
    ],
    szene: {
      frage: 'Can you help me?',
      antwort: 'Sure, let me check.',
      agenten: ['Collects', 'Assesses', 'Acts'],
      systeme: ['Apps', 'Data', 'Workflows'],
      schutz: 'Rules, permissions, log',
    },
    laut: 'At HDI I work on AI agents, the automation behind them and the governance that keeps everything safe. And I help colleagues build solutions of their own.',
    werkzeuge:
      'My tools: Copilot Studio, Power Apps, Power Automate, Dataverse and SharePoint. I am currently going deeper into Azure.',
  },
  projekte: {
    h: 'Things I built',
    code: 'View code',
    bild: 'Screenshot of',
    studynexus: {
      z: '2026, in development',
      d: 'Grades, deadlines and study plan in one app, calculated by the real exam regulations. AI writes most of the code. Architecture, rules and approval are mine.',
      s: 'Next.js, FastAPI, PostgreSQL, Docker',
    },
    phishing: {
      z: '2025, top grade (1.0)',
      d: 'A learning game against fake emails, built alone in Java. Try a small version right here.',
      s: 'Java, Swing, MVC',
    },
    paper: {
      z: '2026, seminar paper by two students',
      frage: 'Can AI test software all on its own?',
      d: 'Not yet. My part of the paper shows what language models can already do in testing and where they fail in large projects.',
    },
    spiel: {
      von: 'From',
      echt: 'Real',
      falsch: 'Fake',
      weiter: 'Next email',
      nochmal: 'Play again',
      richtig: 'Correct.',
      daneben: 'Not quite.',
      ergebnis: 'of 3 spotted',
      mails: [
        {
          v: 'service@parcel-payment.example',
          b: 'Your parcel is waiting!',
          t: 'Pay €1.99 within 2 hours or your parcel will be returned.',
          f: true,
          w: 'Time pressure and a small amount: a typical trap.',
        },
        {
          v: 'library@university.example',
          b: 'Your loan ends on Friday',
          t: 'You can renew the book in your library account as usual.',
          f: false,
          w: 'No link, no pressure, just a reminder.',
        },
        {
          v: 'it-support@company-1ogin.example',
          b: 'Your password expires today',
          t: 'Confirm your old password here to keep your account active.',
          f: true,
          w: 'The sender uses a 1 instead of an l. And nobody asks for your password by email.',
        },
      ],
    },
  },
  gedanken: {
    h: 'Thoughts',
  },
  weg: {
    h: 'My path',
    liste: [
      {
        z: 'since 06/2026',
        o: 'HDI Group',
        r: 'AI Developer (working student)',
        x: 'Spot on Award 2026 for my commitment to the team',
      },
      { z: 'since 08/2024', o: 'Hochschule Hannover', r: 'B.Sc. Applied Computer Science, 5th semester', x: '' },
      { z: '2022 to 2023', o: 'DOC-Computer GmbH', r: 'One-year internship in IT systems integration', x: '' },
      {
        z: '2021 to 2023',
        o: 'Community software project',
        r: 'Built and ran a multiplayer system with several hundred active users',
        x: '',
      },
    ],
    sprachen: 'I speak German and Arabic as native languages and fluent English (C1).',
  },
  kontakt: {
    h: 'Write to me.',
    p: 'About a role, a project or an idea. In English, German or Arabic.',
    bot: 'Or ask my assistant first',
  },
  chat: {
    knopf: 'Ask me anything',
    h: 'Yusef’s assistant',
    status: 'AI, usually answers in seconds',
    info: 'The AI can be wrong. Please do not enter personal data.',
    start: 'Hello! I know Yusef’s background and his projects. What would you like to know?',
    fragen: ['What does Yusef do at HDI?', 'Which projects are there?', 'Where is he heading?'],
    feld: 'Your question',
    senden: 'Send',
    zu: 'Close',
    denkt: 'Writing an answer',
    fehler: 'That did not work. Please try again or write to kontakt@yusefbach.de.',
    limit: 'That was a lot of questions at once. Please wait a few minutes.',
  },
  fuss: { impressum: 'Legal notice', datenschutz: 'Privacy' },
};

const ar: Texte = {
  name: ['يوسف', 'الباش'],
  nameZwei: 'Yusef Bach',
  titel: 'يوسف الباش (Yusef Bach) | مطوّر ذكاء اصطناعي في ألمانيا',
  beschreibung:
    'يوسف الباش (Yusef Bach) مطوّر ذكاء اصطناعي بدوام جزئي في مجموعة HDI وطالب معلوماتية تطبيقية في مدينة هانوفر بألمانيا. يركّز على وكلاء الذكاء الاصطناعي والأتمتة والحوكمة.',
  jobTitle: 'مطوّر ذكاء اصطناعي (طالب عامل)',
  skip: 'انتقل إلى المحتوى',
  navLabel: 'القائمة الرئيسية',
  sprachLabel: 'اللغة',
  menue: 'القائمة',
  nav: { arbeit: 'العمل', projekte: 'المشاريع', gedanken: 'أفكار', weg: 'المسيرة', kontakt: 'التواصل' },
  hero: {
    satz: 'أبني أنظمة يتولّى فيها وكلاء الذكاء الاصطناعي عمليات كاملة.',
    rolle: 'مطوّر ذكاء اصطناعي (طالب عامل) في مجموعة HDI. طالب معلوماتية في هانوفر بألمانيا.',
    cta: 'أرني كيف',
    cv: 'السيرة الذاتية',
    foto: 'صورة شخصية ليوسف الباش',
  },
  arbeit: {
    h: 'بناء وكيل واحد أمر سريع، أما النظام الذي خلفه فلا.',
    beispiel: 'عرض مبسّط. التفاصيل الداخلية تبقى داخلية.',
    schritte: [
      { t: 'في البداية وكيل واحد.', d: 'يجيب عن الأسئلة. هذا مفيد، لكنه وحده لا يغيّر طريقة العمل.' },
      { t: 'ثم يعمل عدة وكلاء معاً.', d: 'واحد يجمع، وواحد يقيّم، وواحد ينفّذ. ولكل منهم مهمة يتقنها.' },
      {
        t: 'الأتمتة تربط كل شيء.',
        d: 'تعمل التطبيقات والبيانات والإجراءات معاً. ويحدث الكثير في الخلفية من دون نقرة واحدة.',
      },
      {
        t: 'والحوكمة تحافظ على الأمان.',
        d: 'صلاحيات وبيئات منفصلة وسجلّ لكل خطوة. أما القرارات المهمة فيتخذها الإنسان.',
      },
    ],
    szene: {
      frage: 'هل يمكنك مساعدتي؟',
      antwort: 'بالتأكيد، سأبحث عن ذلك.',
      agenten: ['يجمع', 'يقيّم', 'ينفّذ'],
      systeme: ['تطبيقات', 'بيانات', 'إجراءات'],
      schutz: 'قواعد وصلاحيات وسجلّ',
    },
    laut: 'أعمل في HDI على وكلاء الذكاء الاصطناعي، وعلى الأتمتة التي خلفهم، وعلى الحوكمة التي تحافظ على أمان كل شيء. كما أساعد الزملاء على بناء حلولهم بأنفسهم.',
    werkzeuge: 'أدواتي: Copilot Studio وPower Apps وPower Automate وDataverse وSharePoint. وأتعمّق حالياً في Azure.',
  },
  projekte: {
    h: 'من بنائي',
    code: 'عرض الشيفرة',
    bild: 'لقطة شاشة من',
    studynexus: {
      z: '2026، قيد التطوير',
      d: 'الدرجات والمواعيد والخطة الدراسية في تطبيق واحد، محسوبة وفق لائحة الامتحانات الحقيقية. يكتب الذكاء الاصطناعي معظم الشيفرة، أما البنية والقواعد والموافقة فمنّي.',
      s: 'Next.js, FastAPI, PostgreSQL, Docker',
    },
    phishing: {
      z: '2025، بأعلى درجة (1.0)',
      d: 'لعبة تعليمية ضد الرسائل المزيّفة، طوّرتها وحدي بلغة Java. جرّب نسخة مصغّرة هنا.',
      s: 'Java, Swing, MVC',
    },
    paper: {
      z: '2026، بحث دراسي لطالبين',
      frage: 'هل يستطيع الذكاء الاصطناعي اختبار البرمجيات وحده؟',
      d: 'ليس بعد. يوضّح الجزء الذي كتبته ما تستطيع النماذج اللغوية فعله في الاختبار وأين تفشل في المشاريع الكبيرة.',
    },
    spiel: {
      von: 'من',
      echt: 'حقيقية',
      falsch: 'مزيّفة',
      weiter: 'الرسالة التالية',
      nochmal: 'مرة أخرى',
      richtig: 'صحيح.',
      daneben: 'ليس تماماً.',
      ergebnis: 'من 3 إجابات صحيحة',
      mails: [
        {
          v: 'service@parcel-payment.example',
          b: 'طردك في الانتظار!',
          t: 'ادفع 1.99 يورو خلال ساعتين وإلا أُعيدت الشحنة.',
          f: true,
          w: 'ضغط الوقت ومبلغ صغير: فخّ معروف.',
        },
        {
          v: 'library@university.example',
          b: 'تنتهي استعارتك يوم الجمعة',
          t: 'يمكنك تمديد الكتاب من حسابك في المكتبة كالمعتاد.',
          f: false,
          w: 'لا رابط ولا ضغط، مجرد تذكير.',
        },
        {
          v: 'it-support@company-1ogin.example',
          b: 'تنتهي صلاحية كلمة مرورك اليوم',
          t: 'أكّد كلمة مرورك القديمة هنا كي يبقى حسابك فعّالاً.',
          f: true,
          w: 'في عنوان المرسل رقم 1 بدلاً من حرف l. ولا أحد يطلب كلمة مرورك بالبريد.',
        },
      ],
    },
  },
  gedanken: {
    h: 'أفكار',
  },
  weg: {
    h: 'مسيرتي',
    liste: [
      {
        z: 'منذ 06/2026',
        o: 'مجموعة HDI',
        r: 'مطوّر ذكاء اصطناعي (طالب عامل)',
        x: 'جائزة Spot on Award 2026 تقديراً لالتزامي في الفريق',
      },
      { z: 'منذ 08/2024', o: 'Hochschule Hannover', r: 'بكالوريوس معلوماتية تطبيقية، الفصل الخامس', x: '' },
      { z: 'من 2022 إلى 2023', o: 'DOC-Computer GmbH', r: 'تدريب لمدة سنة في تكامل أنظمة تقنية المعلومات', x: '' },
      {
        z: 'من 2021 إلى 2023',
        o: 'مشروع برمجي لمجتمع إلكتروني',
        r: 'تطوير وتشغيل نظام متعدد اللاعبين لعدة مئات من المستخدمين النشطين',
        x: '',
      },
    ],
    sprachen: 'العربية والألمانية لغتاي الأم، وأتحدّث الإنجليزية بطلاقة (C1).',
  },
  kontakt: {
    h: 'راسلني.',
    p: 'بشأن وظيفة أو مشروع أو فكرة. بالعربية أو الألمانية أو الإنجليزية.',
    bot: 'أو اسأل مساعدي أولاً',
  },
  chat: {
    knopf: 'اسألني',
    h: 'مساعد يوسف',
    status: 'ذكاء اصطناعي، يجيب عادةً خلال ثوانٍ',
    info: 'قد يخطئ الذكاء الاصطناعي. يُرجى عدم إدخال بيانات شخصية.',
    start: 'أهلاً بك! أعرف مسيرة يوسف ومشاريعه. ماذا تودّ أن تعرف؟',
    fragen: ['ماذا يعمل يوسف في HDI؟', 'ما هي مشاريعه؟', 'إلى أين يتّجه مهنياً؟'],
    feld: 'سؤالك',
    senden: 'إرسال',
    zu: 'إغلاق',
    denkt: 'تجري كتابة الإجابة',
    fehler: 'لم ينجح ذلك. حاول مرة أخرى أو راسل kontakt@yusefbach.de.',
    limit: 'هذه أسئلة كثيرة دفعة واحدة. يُرجى الانتظار بضع دقائق.',
  },
  fuss: { impressum: 'بيانات النشر', datenschutz: 'الخصوصية' },
};
export const texte: Record<Lang, Texte> = { de, en, ar };
