// Texte der Unterseiten: Projekte, Arbeit bei HDI und gemeinsame Beschriftungen. Jede Sprache hat dieselben Bausteine.
import type { Lang, Texte } from './texte';

export type Baustein =
  | { art: 'text'; h: string; p: string }
  | { art: 'film'; h: string; p: string; datei: string }
  | { art: 'vergleich'; h: string; p: string; a: string; b: string }
  | { art: 'fluss'; h: string; p: string; schritte: [string, string][] }
  | { art: 'zahlen'; liste: [string, string][] }
  | { art: 'anteil'; h: string; p: string; wert: number; von: string }
  | { art: 'fragen'; h: string; liste: [string, string][] }
  | { art: 'spiel'; h: string; p: string; s?: Texte['projekte']['spiel'] }
  | { art: 'chat'; h: string; p: string; knopf: string };
export type Projekt = {
  n: string;
  satz: string;
  z: string;
  fakten: [string, string][];
  links: [string, string][];
  teile: Baustein[];
};
export type Slug =
  'studynexus' | 'phishing-defender' | 'agentic-software-engineering' | 'community-software' | 'diese-website';
export const slugs: Slug[] = [
  'studynexus',
  'phishing-defender',
  'agentic-software-engineering',
  'community-software',
  'diese-website',
];

const basis: Record<Lang, Record<'arbeit' | 'projekte' | 'gedanken', string>> = {
  de: { arbeit: '/arbeit/', projekte: '/projekte/', gedanken: '/gedanken/' },
  en: { arbeit: '/en/work/', projekte: '/en/projects/', gedanken: '/en/thoughts/' },
  ar: { arbeit: '/ar/work/', projekte: '/ar/projects/', gedanken: '/ar/thoughts/' },
};
export const weg = (l: Lang, art: 'arbeit' | 'projekte' | 'gedanken', slug = '') =>
  basis[l][art] + (slug ? `${slug}/` : '');
export const wege = (art: 'arbeit' | 'projekte' | 'gedanken', slug = '') => ({
  de: weg('de', art, slug),
  en: weg('en', art, slug),
  ar: weg('ar', art, slug),
});

const GH = 'https://github.com/yusef03/';
const SPIEL = `${GH}PhishingDefender/releases/latest`,
  FAELLE = '/docs/phishing-defender-anwendungsfaelle.pdf';

export const worte = {
  de: {
    alle: 'Alle Projekte',
    zurueckG: 'Alle Gedanken',
    ansehen: 'Projekt ansehen',
    naechstes: 'Nächstes Projekt',
    projekteH: 'Projekte',
    projekteS: 'Was ich gebaut, untersucht und betrieben habe.',
    gedankenS: 'Kurze Texte über Dinge, die ich beim Bauen gelernt habe.',
    klein: 'Auch von mir',
    cv: [
      'Lebenslauf als Code',
      'Mein Lebenslauf ist eine Webseite, die millimetergenau auf A4 druckt. Private Daten bleiben dabei vom Code getrennt.',
    ],
    code: 'Code auf GitHub',
    pause: 'Film anhalten',
    spielen: 'Film abspielen',
    min: 'Min. Lesezeit',
    hinweis: 'Dieser Text entstand für eine frühere Version dieser Seite.',
    arbeitMehr: 'Was ich bei HDI mache',
    weiter: 'Weiterlesen',
    start: 'Zur Startseite',
    fehlt: 'Diese Seite gibt es nicht.',
    fehltP: 'Vielleicht ist sie umgezogen. Hier geht es weiter:',
  },
  en: {
    alle: 'All projects',
    zurueckG: 'All thoughts',
    ansehen: 'View project',
    naechstes: 'Next project',
    projekteH: 'Projects',
    projekteS: 'Things I have built, studied and run.',
    gedankenS: 'Short texts about what I learned while building.',
    klein: 'Also by me',
    cv: [
      'A CV made of code',
      'My CV is a web page that prints on A4 to the millimetre. Private data stays separate from the code.',
    ],
    code: 'Code on GitHub',
    pause: 'Pause film',
    spielen: 'Play film',
    min: 'min read',
    hinweis: 'I wrote this for an earlier version of this site.',
    arbeitMehr: 'What I do at HDI',
    weiter: 'Read on',
    start: 'Go to the home page',
    fehlt: 'This page does not exist.',
    fehltP: 'It may have moved. You can continue here:',
  },
  ar: {
    alle: 'كل المشاريع',
    zurueckG: 'كل الأفكار',
    ansehen: 'عرض المشروع',
    naechstes: 'المشروع التالي',
    projekteH: 'المشاريع',
    projekteS: 'ما بنيته وبحثت فيه وأدرت تشغيله.',
    gedankenS: 'نصوص قصيرة عمّا تعلّمته أثناء البناء.',
    klein: 'من أعمالي أيضاً',
    cv: [
      'سيرة ذاتية مكتوبة بالشيفرة',
      'سيرتي الذاتية صفحة ويب تُطبع على ورق A4 بدقة المليمتر، وتبقى البيانات الخاصة منفصلة عن الشيفرة.',
    ],
    code: 'الشيفرة على GitHub',
    pause: 'إيقاف الفيديو',
    spielen: 'تشغيل الفيديو',
    min: 'دقائق قراءة',
    hinweis: 'كتبت هذا النص لنسخة سابقة من هذا الموقع.',
    arbeitMehr: 'ما أقوم به في HDI',
    weiter: 'تابع القراءة',
    start: 'إلى الصفحة الرئيسية',
    fehlt: 'هذه الصفحة غير موجودة.',
    fehltP: 'ربما نُقلت إلى مكان آخر. يمكنك المتابعة من هنا:',
  },
} satisfies Record<Lang, Record<string, string | string[]>>;

export const arbeit: Record<
  Lang,
  {
    h: string;
    satz: string;
    teile: { t: string; d: string }[];
    kette: string[];
    eingang: [string, string][];
    frage: string;
    antwort: string;
    quelle: string;
    haken: string[];
    preis: string;
    preisP: string;
    schluss: string;
    cta: string;
    titel: string;
    beschreibung: string;
  }
> = {
  de: {
    titel: 'Arbeit bei HDI | Yusef Bach',
    beschreibung:
      'Was Yusef Bach als Werkstudent AI Developer bei der HDI Group macht: KI-Agenten, Automatisierung im Hintergrund, Architektur und Governance.',
    h: 'Meine Arbeit bei HDI',
    satz: 'Ich baue Systeme, die im Hintergrund arbeiten, damit andere den Kopf frei haben.',
    teile: [
      {
        t: 'Vom Prototyp zum sicheren Betrieb',
        d: 'Ein Prototyp steht schnell. Verlässlich wird er erst mit guter Architektur: getrennte Umgebungen, klare Schnittstellen und ein fester Weg bis zum Start. Mit dem gleichen Aufbau helfe ich auch Kolleginnen und Kollegen, die selbst bauen.',
      },
      {
        t: 'Automatisierung im Hintergrund',
        d: 'Ein Ereignis startet den Ablauf, danach greifen Apps, Daten und Agenten ineinander. Die KI schätzt ein und bereitet vor. Wo es wichtig wird, wartet das System auf einen Menschen.',
      },
      {
        t: 'Agenten, die im Team arbeiten',
        d: 'Ein Agent muss nicht alles können. Besser sind mehrere mit klaren Aufgaben, die sich die Arbeit weiterreichen. Das sauber zu verbinden, reizt mich am meisten.',
      },
      {
        t: 'Nachschlagen statt raten',
        d: 'Ein Agent ist nur so gut wie sein Wissen. Ich bereite Quellen so auf, dass er seine Antworten belegen kann. Das Fachwort dafür ist RAG.',
      },
      {
        t: 'Regeln, die eingebaut sind',
        d: 'Wer darf was? Welche Daten dürfen wohin? Was muss vor dem Start geprüft sein? Das heißt Governance, und ich bin gerade mittendrin. Am besten ist sie, wenn man im Alltag nichts davon merkt.',
      },
    ],
    kette: ['Entwicklung', 'Test', 'Freigabe', 'Betrieb'],
    eingang: [
      ['Daten abgleichen', 'Automatisch'],
      ['Freigabe erteilen', 'Mensch'],
      ['Ergebnis ablegen', 'Automatisch'],
    ],
    frage: 'Wie setze ich mein Passwort zurück?',
    antwort: 'Über das Portal, Schritt für Schritt.',
    quelle: 'Quelle: Leitfaden, Seite 3',
    haken: ['Rechte geklärt', 'Umgebungen getrennt', 'Vor dem Start getestet', 'Jeder Schritt protokolliert'],
    preis: 'Spot on Award 2026',
    preisP: 'Eine interne Auszeichnung für mein Engagement.',
    schluss:
      'Alles hier ist vereinfacht, und die Beispiele sind ausgedacht. Projekte, Namen und Zahlen bleiben intern.',
    cta: 'Lass uns darüber reden',
  },
  en: {
    titel: 'Work at HDI | Yusef Bach',
    beschreibung:
      'What Yusef Bach does as a working student AI Developer at HDI Group: AI agents, automation in the background, architecture and governance.',
    h: 'My work at HDI',
    satz: 'I build systems that work in the background, so others can focus on what matters.',
    teile: [
      {
        t: 'From prototype to safe operation',
        d: 'A prototype is quick to build. It only becomes reliable with good architecture: separate environments, clear interfaces and a fixed path to launch. I use the same approach to help colleagues who build things themselves.',
      },
      {
        t: 'Automation in the background',
        d: 'An event starts the workflow, then apps, data and agents work hand in hand. AI assesses and prepares. When something important comes up, the system waits for a person.',
      },
      {
        t: 'Agents that work as a team',
        d: 'One agent does not have to do everything. Several with clear jobs, passing work on to each other, are better. Connecting them cleanly is the part I enjoy most.',
      },
      {
        t: 'Looking it up instead of guessing',
        d: 'An agent is only as good as its knowledge. I prepare sources so that it can back up its answers. The technical term is RAG.',
      },
      {
        t: 'Rules that are built in',
        d: 'Who may do what? Which data may go where? What has to be checked before launch? This is called governance, and I am right in the middle of it. It works best when nobody notices it day to day.',
      },
    ],
    kette: ['Development', 'Test', 'Approval', 'Operation'],
    eingang: [
      ['Compare data', 'Automatic'],
      ['Give approval', 'Person'],
      ['Store result', 'Automatic'],
    ],
    frage: 'How do I reset my password?',
    antwort: 'In the portal, step by step.',
    quelle: 'Source: guide, page 3',
    haken: ['Permissions settled', 'Environments separated', 'Tested before launch', 'Every step logged'],
    preis: 'Spot on Award 2026',
    preisP: 'An internal award for my commitment.',
    schluss: 'Everything here is simplified, and the examples are made up. Projects, names and figures stay internal.',
    cta: 'Let’s talk about it',
  },
  ar: {
    titel: 'العمل في HDI | يوسف الباش',
    beschreibung:
      'ما يقوم به يوسف الباش كمطوّر ذكاء اصطناعي (طالب عامل) في مجموعة HDI: وكلاء ذكاء اصطناعي، وأتمتة في الخلفية، وبنية أنظمة، وحوكمة.',
    h: 'عملي في HDI',
    satz: 'أبني أنظمة تعمل في الخلفية كي يتفرّغ الآخرون لما هو أهم.',
    teile: [
      {
        t: 'من النموذج الأولي إلى التشغيل الآمن',
        d: 'يُبنى النموذج الأولي بسرعة، لكنه لا يصبح موثوقاً إلا ببنية جيدة: بيئات منفصلة، وواجهات واضحة، وطريق ثابت حتى الإطلاق. وبالأسلوب نفسه أساعد الزملاء الذين يبنون بأنفسهم.',
      },
      {
        t: 'أتمتة في الخلفية',
        d: 'حدث واحد يبدأ الإجراء، ثم تعمل التطبيقات والبيانات والوكلاء معاً. يقيّم الذكاء الاصطناعي ويجهّز، وعند الأمور المهمة ينتظر النظام قرار الإنسان.',
      },
      {
        t: 'وكلاء يعملون كفريق',
        d: 'لا يحتاج وكيل واحد إلى إتقان كل شيء. الأفضل عدة وكلاء بمهام واضحة يسلّم بعضهم العمل لبعض. وربطهم بشكل سليم هو أكثر ما يستهويني.',
      },
      {
        t: 'البحث بدلاً من التخمين',
        d: 'الوكيل جيّد بقدر جودة معرفته. أجهّز المصادر بحيث يستطيع إسناد إجاباته إليها. المصطلح التقني لذلك هو RAG.',
      },
      {
        t: 'قواعد مدمجة من البداية',
        d: 'من يحقّ له ماذا؟ وأي بيانات تذهب إلى أين؟ وما الذي يجب فحصه قبل الإطلاق؟ هذا ما يُسمّى الحوكمة، وأنا منغمس فيها حالياً. وأفضلها ما لا يلاحظه أحد في العمل اليومي.',
      },
    ],
    kette: ['التطوير', 'الاختبار', 'الموافقة', 'التشغيل'],
    eingang: [
      ['مطابقة البيانات', 'تلقائي'],
      ['منح الموافقة', 'إنسان'],
      ['حفظ النتيجة', 'تلقائي'],
    ],
    frage: 'كيف أعيد تعيين كلمة المرور؟',
    antwort: 'عبر البوابة، خطوة بخطوة.',
    quelle: 'المصدر: الدليل، صفحة 3',
    haken: ['الصلاحيات واضحة', 'البيئات منفصلة', 'اختبار قبل الإطلاق', 'كل خطوة مسجّلة'],
    preis: 'جائزة Spot on Award 2026',
    preisP: 'جائزة داخلية تقديراً لالتزامي.',
    schluss: 'كل ما هنا مبسّط والأمثلة من خيالي. أما المشاريع والأسماء والأرقام فتبقى داخلية.',
    cta: 'لنتحدّث عن ذلك',
  },
};

export const projekte: Record<Lang, Record<Slug, Projekt>> = {
  de: {
    studynexus: {
      n: 'StudyNexus',
      z: '2026, in Entwicklung',
      satz: 'Mein Studium in einer App. Die KI schreibt den Code, aber ich glaube ihr nicht alles.',
      fakten: [
        ['Meine Rolle', 'Konzept, Architektur und Steuerung der Umsetzung mit KI-⁠Werkzeugen'],
        ['Für wen', 'Angewandte Informatik an der Hochschule Hannover'],
        ['Technik', 'Next.js, FastAPI, PostgreSQL, Redis, Docker'],
        ['Stand', 'Läuft lokal, noch nicht veröffentlicht'],
      ],
      links: [['Code auf GitHub', `${GH}studynexus`]],
      teile: [
        {
          art: 'text',
          h: 'Alles grün und trotzdem falsch',
          p: 'Jede Prüfung in der App war bestanden. Dann kam mein echter Notenspiegel, und in der App fehlten zwei Leistungspunkte. Die KI hatte eine Regel falsch verstanden und ihre eigene Arbeit mit demselben Irrtum geprüft.',
        },
        {
          art: 'anteil',
          h: 'Dann haben wir Fehler versteckt',
          p: '855 kleine Fehler wurden absichtlich in die Berechnung eingebaut, einer nach dem anderen. Etwa 12 von 100 hat niemand bemerkt. Danach kamen neue Prüfungen dazu, jetzt sind es noch 2.',
          wert: 12,
          von: 'Zuerst 756, jetzt 838 von 855 Fehlern gefunden',
        },
        {
          art: 'spiel',
          h: 'Hättest du es gemerkt?',
          p: 'Drei Fälle aus dem Projekt. Darf das in die App?',
          s: {
            von: 'Es geht um:',
            echt: 'Darf rein',
            falsch: 'Zurück damit',
            weiter: 'Nächster Fall',
            nochmal: 'Noch einmal',
            richtig: 'Hätte ich auch so gemacht.',
            daneben: 'Ich habe anders entschieden.',
            ergebnis: 'von 3 wie ich',
            mails: [
              {
                v: 'Abschlussnote',
                b: 'Nur ein Zeichen ist anders',
                t: 'Aus „bis 1,5“ wird „besser als 1,5“. Alle Prüfungen sagen: passt.',
                f: true,
                w: 'Wer genau 1,5 hat, bekäme plötzlich „Gut“ statt „Sehr gut“. Das war einer der versteckten Fehler, und keine Prüfung hat ihn bemerkt. Jetzt fällt er auf.',
              },
              {
                v: 'Schutz beim Anmelden',
                b: 'Zu viele falsche Passwörter: gesperrt',
                t: 'Woher jemand kommt, steht in der Anfrage selbst. Danach richtet sich die Sperre.',
                f: true,
                w: 'Das ist wie ein Türsteher, der jeden nach seinem Namen fragt und alles glaubt. Mit einer neuen Angabe bei jedem Versuch kam man an der Sperre vorbei.',
              },
              {
                v: 'Noten einlesen',
                b: 'Hier arbeitet keine KI',
                t: 'Die App liest den Notenspiegel nach festen Regeln, obwohl eine KI flexibler wäre.',
                f: false,
                w: 'Noten sind privat, und das Ergebnis muss jedes Mal gleich sein. Manchmal ist weniger KI die bessere Lösung.',
              },
            ],
          },
        },
        {
          art: 'film',
          h: 'Hochladen statt abtippen',
          p: 'Die App liest den Notenspiegel und zeigt, was sie verstanden hat. Gespeichert wird erst, wenn man zustimmt.',
          datei: 'studynexus-noten',
        },
        {
          art: 'film',
          h: 'Durchgefallen? Der Plan rechnet neu.',
          p: 'Kaum jemand studiert genau nach Plan. Die App verteilt offene Prüfungen neu und zeigt, wann man voraussichtlich fertig ist.',
          datei: 'studynexus-studienplan',
        },
        {
          art: 'fluss',
          h: 'So arbeite ich mit KI',
          p: 'Wie mit einem sehr schnellen Kollegen, der sich nie unsicher anhört.',
          schritte: [
            ['Erklären', 'Ich lege fest, was gilt und warum. Dann muss die KI nicht raten.'],
            ['Bauen lassen', 'Sie schreibt den Code in kleinen Etappen.'],
            ['Misstrauen', 'Geprüft wird mit etwas, das nicht von der KI kommt, zum Beispiel dem Notenspiegel.'],
            ['Entscheiden', 'Ohne mein Okay wird nichts veröffentlicht.'],
          ],
        },
        {
          art: 'zahlen',
          liste: [
            ['660', 'automatische Prüfungen'],
            ['15', 'Sicherheitslücken gefunden und geschlossen'],
            ['37', 'Module aus der Prüfungsordnung'],
            ['25', 'Entscheidungen mit Begründung'],
          ],
        },
        {
          art: 'fragen',
          h: 'Nachgefragt, auch für Technikfans',
          liste: [
            [
              'Was hat die KI gemacht und was du?',
              'Code und Tests hat zum großen Teil die KI geschrieben. Von mir kommen Idee, Architektur, Anforderungen und die Entscheidung, was bleibt.',
            ],
            [
              'Wie heißt das mit den versteckten Fehlern?',
              'Mutation Testing, hier mit mutmut. Vorher lag die Testabdeckung im Backend schon bei 100 %. Sie zeigt aber nur, welche Zeilen gelaufen sind, und nicht, ob das Ergebnis stimmt.',
            ],
            [
              'Wie hältst du die KI in der Spur?',
              'Wichtige Architekturregeln sind selbst Tests: Der Rechenkern kennt keine Datenbank, Noten haben eine einzige Quelle, und ohne Anmeldung antwortet nur, was öffentlich sein soll. Dazu prüfen zufällig erzeugte Studienverläufe die Regeln.',
            ],
            [
              'Wie ist die App aufgebaut?',
              'Next.js prüft Sitzung und Herkunft, FastAPI prüft Rechte, PostgreSQL speichert. Die Prüfungsordnung liegt als geprüftes JSON in der Datenbank. Ein weiterer Studiengang braucht vor allem neue Daten.',
            ],
            [
              'Was fehlt noch?',
              'Ein zweiter Studiengang, Tests mit anderen Studierenden und der echte Betrieb. Den Vergleich mit dem Notenspiegel mache ich noch von Hand.',
            ],
          ],
        },
      ],
    },
    'phishing-defender': {
      n: 'Phishing Defender',
      z: '2025, Note 1,0',
      satz: 'Ein Lernspiel, das Kindern zeigt, wie man gefälschte E-⁠Mails erkennt.',
      fakten: [
        ['Meine Rolle', 'Allein geplant und entwickelt'],
        ['Zeitraum', '12 Wochen im 3. Semester'],
        ['Technik', 'Java 17 und Swing, ohne Game-⁠Engine'],
        ['Ergebnis', 'Note 1,0'],
      ],
      links: [
        ['Spiel herunterladen', SPIEL],
        ['Code auf GitHub', `${GH}PhishingDefender`],
        ['Anwendungsfälle (PDF)', FAELLE],
      ],
      teile: [
        {
          art: 'film',
          h: 'Echt oder falsch? Die Uhr läuft.',
          p: 'Drei Level, drei Leben. Wer fünfmal hintereinander richtig liegt, bekommt den Firewall-⁠Bonus: mehr Zeit und doppelte Punkte.',
          datei: 'phishing-spiel',
        },
        { art: 'spiel', h: 'Probier es selbst', p: 'Drei E-⁠Mails. Welche davon sind echt?' },
        {
          art: 'vergleich',
          h: 'Vom Papier zum Spiel',
          p: 'Angefangen hat alles mit einer Bleistiftskizze. Der Aufbau ist fast gleich geblieben.',
          a: 'Handgezeichnete Skizze des Spielbildschirms',
          b: 'Der fertige Spielbildschirm',
        },
        {
          art: 'fragen',
          h: 'Was ich dabei gelernt habe',
          liste: [
            [
              'Wie wird man in 12 Wochen fertig?',
              'Zuerst das Spielprinzip, danach alles andere. Jede Funktion ging auf einen Anwendungsfall zurück, den ich vorher beschrieben hatte.',
            ],
            [
              'Was war schwierig?',
              'Java Swing ist alt und verhält sich beim Layout oft überraschend. Für Scrollen und flüssige Animationen habe ich eigene Bausteine geschrieben.',
            ],
            [
              'Wie ist der Code aufgebaut?',
              'Daten, Logik und Anzeige sind getrennt (MVC). Eigene Klassen kümmern sich um Einstellungen, Ton und Punkte.',
            ],
          ],
        },
      ],
    },
    'agentic-software-engineering': {
      n: 'Agentic Software Engineering',
      z: '2026, Seminararbeit',
      satz: 'Kann KI Software ganz allein testen?',
      fakten: [
        ['Art', 'Seminararbeit an der Hochschule Hannover, zu zweit geschrieben'],
        ['Mein Teil', 'Einleitung, Grundlagen und Stand der Forschung'],
        ['Zeitraum', 'Abgabe im Mai 2026'],
      ],
      links: [],
      teile: [
        {
          art: 'anteil',
          h: '2 von 100 Zeilen',
          p: 'So viel Code hat das beste Modell in einer Studie mit 111 echten Java-⁠Projekten getestet. Bei kleinen Funktionen waren die Tests brauchbar, bei Millionen Zeilen brach die Leistung ein.',
          wert: 2,
          von: 'Quelle: Siddiq et al., SF110-Benchmark, Modell Codex',
        },
        {
          art: 'fluss',
          h: 'Was hilft: ein fester Ablauf',
          p: 'Viele Tests scheiterten schon an einfachen Fehlern. Besser wurde es, wenn das Modell seine eigenen Fehlermeldungen zurückbekam.',
          schritte: [
            ['Schreiben', 'Das Modell erstellt einen Test.'],
            ['Ausführen', 'Der Compiler prüft ihn.'],
            ['Zurückgeben', 'Die Fehlermeldung geht an das Modell.'],
            ['Korrigieren', 'Es verbessert seinen Test selbst.'],
          ],
        },
        {
          art: 'text',
          h: 'Agenten brauchen klare Aufträge',
          p: 'Der zweite Teil der Arbeit beschreibt das SASE-⁠Modell: genaue Aufträge, getrennte Bereiche für Mensch und Maschine und am Ende ein Nachweis, dass die Tests stimmen.',
        },
        {
          art: 'text',
          h: 'Unsere Antwort',
          p: 'Noch nicht allein. Zuverlässig wird KI erst mit festen Abläufen und einem Menschen, der prüft und entscheidet.',
        },
      ],
    },
    'community-software': {
      n: 'Community-Software',
      z: '2021 bis 2023',
      satz: 'Ein Mehrspielersystem mit mehreren hundert aktiven Nutzern, entwickelt und betrieben.',
      fakten: [
        ['Meine Rolle', 'Entwicklung, Betrieb und technischer Support'],
        ['Zeitraum', 'Januar 2021 bis September 2023'],
        ['Technik', 'Lua, JavaScript, MySQL, Git'],
      ],
      links: [],
      teile: [
        {
          art: 'text',
          h: 'Wenn alle gleichzeitig spielen',
          p: 'Viele Spieler bedeuten viele Datenbankabfragen auf einmal. Asynchrone Zugriffe, passende Indizes und Zwischenspeicher haben das System flüssig gehalten.',
        },
        {
          art: 'fluss',
          h: 'Erst testen, dann live',
          p: 'An einem laufenden System probiert man nichts aus. Jedes Update ging denselben Weg.',
          schritte: [
            ['Entwickeln', 'Neue Funktionen entstehen getrennt vom Betrieb.'],
            ['Testen', 'Eine eigene Umgebung zeigt Fehler früh.'],
            ['Dokumentieren', 'Das Moderationsteam weiß, was sich ändert.'],
            ['Live gehen', 'Versioniert mit Git.'],
          ],
        },
        {
          art: 'text',
          h: 'Support gehört dazu',
          p: 'Wünsche kamen direkt aus der Community, und ich habe sie in Funktionen übersetzt. Gemeldete Fehler habe ich nachgestellt, eingegrenzt und behoben.',
        },
      ],
    },
    'diese-website': {
      n: 'Diese Website',
      z: 'seit 2025',
      satz: 'Drei Sprachen, ein räumliches Foto und ein Assistent, der nur sagt, was er weiß.',
      fakten: [
        ['Technik', 'Astro, TypeScript, WebGL, Gemini'],
        ['Sprachen', 'Deutsch, Englisch, Arabisch von rechts nach links'],
        ['Prinzip', 'Kein Tracking, keine Cookies'],
      ],
      links: [],
      teile: [
        {
          art: 'fluss',
          h: 'So entsteht eine Antwort',
          p: 'Der Assistent darf sich nichts ausdenken. Deshalb geht jede Frage diesen Weg.',
          schritte: [
            ['Prüfen', 'Herkunft, Länge und Häufigkeit der Anfrage.'],
            ['Nachschlagen', 'Nur freigegebene Fakten über mich.'],
            ['Antworten', 'Fällt ein Modell aus, übernimmt das nächste.'],
            ['Kontrollieren', 'Halbe Antworten werden verworfen.'],
          ],
        },
        {
          art: 'chat',
          h: 'Stell ihm eine Frage',
          p: 'Frag nach meiner Arbeit, meinen Projekten oder danach, was er nicht weiß.',
          knopf: 'Assistent öffnen',
        },
        {
          art: 'fragen',
          h: 'Noch mehr Details',
          liste: [
            [
              'Warum bewegt sich das Foto?',
              'Es ist ein normales Foto mit einer Tiefenkarte. Die Grafikkarte verschiebt die Bildpunkte ein wenig, dadurch wirkt es räumlich.',
            ],
            [
              'Was speichert der Chat?',
              'Hier nichts. Die Frage geht an Google Gemini, und beim Schließen der Seite ist der Verlauf weg.',
            ],
            [
              'Wie werden die Texte übersetzt?',
              'Jede Sprache hat eigene Seiten. So finden Suchmaschinen alle drei, und Arabisch läuft wirklich von rechts nach links.',
            ],
          ],
        },
      ],
    },
  },
  en: {
    studynexus: {
      n: 'StudyNexus',
      z: '2026, in development',
      satz: 'My degree in one app. AI writes the code, but I do not believe everything it says.',
      fakten: [
        ['My role', 'Concept, architecture and directing the build with AI tools'],
        ['For', 'Applied Computer Science at Hochschule Hannover'],
        ['Technology', 'Next.js, FastAPI, PostgreSQL, Redis, Docker'],
        ['Status', 'Runs locally, not published yet'],
      ],
      links: [['Code on GitHub', `${GH}studynexus`]],
      teile: [
        {
          art: 'text',
          h: 'All green and still wrong',
          p: 'Every check in the app had passed. Then came my real transcript, and the app was two credits short. The AI had misunderstood one rule and checked its own work with the same mistake.',
        },
        {
          art: 'anteil',
          h: 'So we hid some mistakes',
          p: '855 small mistakes were put into the calculation on purpose, one at a time. About 12 in 100 went unnoticed. After adding new checks, 2 are left.',
          wert: 12,
          von: 'First 756, now 838 of 855 mistakes found',
        },
        {
          art: 'spiel',
          h: 'Would you have noticed?',
          p: 'Three cases from the project. Should this go into the app?',
          s: {
            von: 'This is about:',
            echt: 'Let it in',
            falsch: 'Send it back',
            weiter: 'Next case',
            nochmal: 'Play again',
            richtig: 'I would have done the same.',
            daneben: 'I decided differently.',
            ergebnis: 'of 3 like me',
            mails: [
              {
                v: 'Final grade',
                b: 'Only one character is different',
                t: '“Up to 1.5” becomes “better than 1.5”. Every check says it is fine.',
                f: true,
                w: 'In Germany, 1.0 is the best grade. Anyone with exactly 1.5 would suddenly get “good” instead of “very good”. It was one of the hidden mistakes, and no check noticed. Now one does.',
              },
              {
                v: 'Login protection',
                b: 'Too many wrong passwords: blocked',
                t: 'Each request says where it comes from. The block relies on that.',
                f: true,
                w: 'That is like a doorman who asks everyone for their name and believes every answer. With a new answer on each attempt, you could get past the block.',
              },
              {
                v: 'Reading grades',
                b: 'No AI at work here',
                t: 'The app reads the transcript with fixed rules, although AI would be more flexible.',
                f: false,
                w: 'Grades are private, and the result has to be the same every time. Sometimes less AI is the better solution.',
              },
            ],
          },
        },
        {
          art: 'film',
          h: 'Upload instead of typing',
          p: 'The app reads the transcript and shows what it understood. Nothing is saved until you agree.',
          datei: 'studynexus-noten',
        },
        {
          art: 'film',
          h: 'Failed an exam? The plan adapts.',
          p: 'Hardly anyone studies exactly to plan. The app rearranges the remaining exams and shows when you are likely to finish.',
          datei: 'studynexus-studienplan',
        },
        {
          art: 'fluss',
          h: 'How I work with AI',
          p: 'Like with a very fast colleague who never sounds unsure.',
          schritte: [
            ['Explain', 'I define what applies and why, so the AI does not have to guess.'],
            ['Let it build', 'It writes the code in small stages.'],
            ['Distrust', 'The check uses something that does not come from the AI, such as my transcript.'],
            ['Decide', 'Nothing is published without my okay.'],
          ],
        },
        {
          art: 'zahlen',
          liste: [
            ['660', 'automated checks'],
            ['15', 'security gaps found and closed'],
            ['37', 'modules from the exam regulations'],
            ['25', 'decisions with reasons'],
          ],
        },
        {
          art: 'fragen',
          h: 'Good questions, also for tech fans',
          liste: [
            [
              'What did the AI do, and what did you do?',
              'The AI wrote most of the code and the tests. The idea, the architecture, the requirements and the decision about what stays are mine.',
            ],
            [
              'What is the hidden mistakes method called?',
              'Mutation testing, here with mutmut. Test coverage in the backend was already at 100%. But coverage only shows which lines ran, not whether the result is right.',
            ],
            [
              'How do you keep the AI on track?',
              'Important architecture rules are tests themselves: the calculation core does not know the database, grades have a single source, and without a login only public routes answer. Randomly generated study histories also check the rules.',
            ],
            [
              'How is the app built?',
              'Next.js checks session and origin, FastAPI checks permissions, PostgreSQL stores the data. The exam regulations are validated JSON in the database. Another degree mainly needs new data.',
            ],
            [
              'What is still missing?',
              'A second degree, tests with other students and real operation. I still compare with the transcript by hand.',
            ],
          ],
        },
      ],
    },
    'phishing-defender': {
      n: 'Phishing Defender',
      z: '2025, top grade (1.0)',
      satz: 'A learning game that shows children how to spot fake emails.',
      fakten: [
        ['My role', 'Planned and built alone'],
        ['Time', '12 weeks in my 3rd semester'],
        ['Technology', 'Java 17 and Swing, no game engine'],
        ['Result', 'Grade 1.0, the best in Germany’s system'],
      ],
      links: [
        ['Download the game', SPIEL],
        ['Code on GitHub', `${GH}PhishingDefender`],
        ['Use cases (PDF, German)', FAELLE],
      ],
      teile: [
        {
          art: 'film',
          h: 'Real or fake? The clock is ticking.',
          p: 'Three levels, three lives. Five correct answers in a row unlock the firewall bonus: more time and double points.',
          datei: 'phishing-spiel',
        },
        { art: 'spiel', h: 'Try it yourself', p: 'Three emails. Which ones are real?' },
        {
          art: 'vergleich',
          h: 'From paper to game',
          p: 'It all started with a pencil sketch. The layout has hardly changed since.',
          a: 'Hand-drawn sketch of the game screen',
          b: 'The finished game screen',
        },
        {
          art: 'fragen',
          h: 'What I learned',
          liste: [
            [
              'How do you finish in 12 weeks?',
              'The core game first, everything else after. Every feature went back to a use case I had described beforehand.',
            ],
            [
              'What was difficult?',
              'Java Swing is old and its layouts are often surprising. I wrote my own components for scrolling and smooth animations.',
            ],
            [
              'How is the code structured?',
              'Data, logic and display are separate (MVC). Dedicated classes take care of settings, sound and points.',
            ],
          ],
        },
      ],
    },
    'agentic-software-engineering': {
      n: 'Agentic Software Engineering',
      z: '2026, seminar paper',
      satz: 'Can AI test software all on its own?',
      fakten: [
        ['Type', 'Seminar paper at Hochschule Hannover, written by two students'],
        ['My part', 'Introduction, foundations and state of research'],
        ['Time', 'Submitted in May 2026'],
      ],
      links: [],
      teile: [
        {
          art: 'anteil',
          h: '2 out of 100 lines',
          p: 'That is how much code the best model tested in a study of 111 real Java projects. For small functions the tests were usable. With millions of lines, performance collapsed.',
          wert: 2,
          von: 'Source: Siddiq et al., SF110 benchmark, Codex model',
        },
        {
          art: 'fluss',
          h: 'What helps: a fixed workflow',
          p: 'Many tests failed because of simple errors. Results improved when the model got its own error messages back.',
          schritte: [
            ['Write', 'The model creates a test.'],
            ['Run', 'The compiler checks it.'],
            ['Return', 'The error message goes back to the model.'],
            ['Correct', 'It improves its own test.'],
          ],
        },
        {
          art: 'text',
          h: 'Agents need clear instructions',
          p: 'The second part of the paper describes the SASE model: precise tasks, separate areas for people and machines, and proof at the end that the tests are right.',
        },
        {
          art: 'text',
          h: 'Our answer',
          p: 'Not on its own yet. AI becomes reliable with fixed workflows and a person who checks and decides.',
        },
      ],
    },
    'community-software': {
      n: 'Community software',
      z: '2021 to 2023',
      satz: 'A multiplayer system with several hundred active users, built and operated.',
      fakten: [
        ['My role', 'Development, operations and technical support'],
        ['Time', 'January 2021 to September 2023'],
        ['Technology', 'Lua, JavaScript, MySQL, Git'],
      ],
      links: [],
      teile: [
        {
          art: 'text',
          h: 'When everyone plays at once',
          p: 'Many players mean many database queries at the same time. Asynchronous access, the right indexes and caching kept the system smooth.',
        },
        {
          art: 'fluss',
          h: 'Test first, then go live',
          p: 'You do not experiment on a running system. Every update took the same path.',
          schritte: [
            ['Develop', 'New features are built away from live operations.'],
            ['Test', 'A separate environment shows errors early.'],
            ['Document', 'The moderation team knows what will change.'],
            ['Go live', 'Versioned with Git.'],
          ],
        },
        {
          art: 'text',
          h: 'Support is part of it',
          p: 'Requests came straight from the community, and I turned them into features. I reproduced reported bugs, narrowed them down and fixed them.',
        },
      ],
    },
    'diese-website': {
      n: 'This website',
      z: 'since 2025',
      satz: 'Three languages, a photo with depth and an assistant that only says what it knows.',
      fakten: [
        ['Technology', 'Astro, TypeScript, WebGL, Gemini'],
        ['Languages', 'German, English, and Arabic from right to left'],
        ['Principle', 'No tracking, no cookies'],
      ],
      links: [],
      teile: [
        {
          art: 'fluss',
          h: 'How an answer is made',
          p: 'The assistant must not make things up. That is why every question takes this path.',
          schritte: [
            ['Check', 'Origin, length and frequency of the request.'],
            ['Look up', 'Only approved facts about me.'],
            ['Answer', 'If one model fails, the next takes over.'],
            ['Control', 'Incomplete answers are thrown away.'],
          ],
        },
        {
          art: 'chat',
          h: 'Ask it something',
          p: 'Ask about my work, my projects or what it does not know.',
          knopf: 'Open the assistant',
        },
        {
          art: 'fragen',
          h: 'More details',
          liste: [
            [
              'Why does the photo move?',
              'It is a normal photo with a depth map. The graphics card shifts the pixels slightly, which makes it look three-dimensional.',
            ],
            [
              'What does the chat store?',
              'Nothing here. The question goes to Google Gemini, and the history is gone when you close the page.',
            ],
            [
              'How are the texts translated?',
              'Each language has its own pages. Search engines find all three, and Arabic really runs from right to left.',
            ],
          ],
        },
      ],
    },
  },
  ar: {
    studynexus: {
      n: 'StudyNexus',
      z: '2026، قيد التطوير',
      satz: 'دراستي في تطبيق واحد. يكتب الذكاء الاصطناعي الشيفرة، لكنني لا أصدّق كل ما يقوله.',
      fakten: [
        ['دوري', 'الفكرة والبنية وإدارة التنفيذ بمساعدة أدوات الذكاء الاصطناعي'],
        ['لمن', 'المعلوماتية التطبيقية في Hochschule Hannover'],
        ['التقنيات', 'Next.js, FastAPI, PostgreSQL, Redis, Docker'],
        ['الحالة', 'يعمل محلياً ولم يُنشر بعد'],
      ],
      links: [['الشيفرة على GitHub', `${GH}studynexus`]],
      teile: [
        {
          art: 'text',
          h: 'كل شيء ناجح والنتيجة خاطئة',
          p: 'نجحت كل الفحوص في التطبيق. ثم جاء كشف درجاتي الحقيقي، فإذا بنقطتين ناقصتين. أساء الذكاء الاصطناعي فهم قاعدة واحدة، ثم فحص عمله بالخطأ نفسه.',
        },
        {
          art: 'anteil',
          h: 'لذلك أخفينا أخطاء عمداً',
          p: 'أُدخل 855 خطأً صغيراً في الحساب عمداً، واحداً تلو الآخر. نحو 12 من كل 100 لم يلاحظها أحد. وبعد إضافة فحوص جديدة بقي 2.',
          wert: 12,
          von: 'اكتُشف 756 خطأً أولاً، والآن 838 من 855',
        },
        {
          art: 'spiel',
          h: 'هل كنت ستلاحظ ذلك؟',
          p: 'ثلاث حالات من المشروع. هل يدخل هذا إلى التطبيق؟',
          s: {
            von: 'الموضوع:',
            echt: 'يدخل',
            falsch: 'أعيده',
            weiter: 'الحالة التالية',
            nochmal: 'مرة أخرى',
            richtig: 'كنت سأقرّر مثلك.',
            daneben: 'كان قراري مختلفاً.',
            ergebnis: 'من 3 مثل قراري',
            mails: [
              {
                v: 'المعدّل النهائي',
                b: 'تغيّر رمز واحد فقط',
                t: 'بدلاً من «حتى 1.5» أصبح الشرط «أفضل من 1.5». وكل الفحوص تقول إن الأمر سليم.',
                f: true,
                w: 'في ألمانيا 1.0 هي أفضل درجة. من معدّله 1.5 تماماً كان سيحصل على «جيد» بدلاً من «جيد جداً». كان هذا أحد الأخطاء المخفية ولم يلاحظه أي فحص. الآن يُكتشف.',
              },
              {
                v: 'حماية تسجيل الدخول',
                b: 'كلمات مرور خاطئة كثيرة: حظر',
                t: 'يذكر كل طلب من أين جاء، وعلى ذلك يعتمد الحظر.',
                f: true,
                w: 'هذا يشبه حارساً يسأل كل شخص عن اسمه ويصدّق أي جواب. بجواب جديد في كل محاولة كان يمكن تجاوز الحظر.',
              },
              {
                v: 'قراءة الدرجات',
                b: 'لا يعمل هنا أي ذكاء اصطناعي',
                t: 'يقرأ التطبيق كشف الدرجات بقواعد ثابتة، مع أن الذكاء الاصطناعي أكثر مرونة.',
                f: false,
                w: 'الدرجات خاصة، ويجب أن تكون النتيجة نفسها في كل مرة. أحياناً يكون القليل من الذكاء الاصطناعي هو الحل الأفضل.',
              },
            ],
          },
        },
        {
          art: 'film',
          h: 'ارفع الملف بدلاً من الكتابة',
          p: 'يقرأ التطبيق كشف الدرجات ويعرض ما فهمه. لا يُحفظ شيء قبل موافقتك.',
          datei: 'studynexus-noten',
        },
        {
          art: 'film',
          h: 'رسبت في امتحان؟ الخطة تُحسب من جديد.',
          p: 'قلّما يدرس أحد وفق الخطة تماماً. يعيد التطبيق توزيع الامتحانات المتبقية ويعرض موعد التخرّج المتوقّع.',
          datei: 'studynexus-studienplan',
        },
        {
          art: 'fluss',
          h: 'هكذا أعمل مع الذكاء الاصطناعي',
          p: 'كما أعمل مع زميل سريع جداً لا يبدو عليه الشك أبداً.',
          schritte: [
            ['أشرح', 'أحدّد القواعد وأسبابها حتى لا يضطر إلى التخمين.'],
            ['أتركه يبني', 'يكتب الشيفرة على مراحل صغيرة.'],
            ['أشكّ', 'أفحص بشيء لا يأتي من الذكاء الاصطناعي، مثل كشف الدرجات.'],
            ['أقرّر', 'لا يُنشر شيء من دون موافقتي.'],
          ],
        },
        {
          art: 'zahlen',
          liste: [
            ['660', 'فحصاً آلياً'],
            ['15', 'ثغرة أمنية اكتُشفت وأُغلقت'],
            ['37', 'مادة من لائحة الامتحانات'],
            ['25', 'قراراً مع أسبابه'],
          ],
        },
        {
          art: 'fragen',
          h: 'أسئلة وأجوبة، ولمحبّي التقنية أيضاً',
          liste: [
            [
              'ماذا فعل الذكاء الاصطناعي وماذا فعلت أنت؟',
              'كتب الذكاء الاصطناعي معظم الشيفرة والاختبارات. أما الفكرة والبنية والمتطلبات وقرار ما يبقى فمن عملي.',
            ],
            [
              'ما اسم طريقة الأخطاء المخفية؟',
              'اسمها Mutation Testing، واستُخدمت هنا أداة mutmut. كانت تغطية الاختبارات في الخادم 100% من قبل، لكنها تبيّن فقط أي الأسطر نُفّذت، لا إن كانت النتيجة صحيحة.',
            ],
            [
              'كيف تُبقي الذكاء الاصطناعي على المسار؟',
              'أهم قواعد البنية هي نفسها اختبارات: نواة الحساب لا تعرف قاعدة البيانات، وللدرجات مصدر واحد، ومن دون تسجيل الدخول لا يجيب إلا ما هو عام. كما تفحص القواعدَ مساراتٌ دراسية تُولَّد عشوائياً.',
            ],
            [
              'كيف بُني التطبيق؟',
              'يفحص Next.js الجلسة ومصدر الطلب، ويفحص FastAPI الصلاحيات، ويحفظ PostgreSQL البيانات. لائحة الامتحانات محفوظة في قاعدة البيانات بصيغة JSON مدقّقة. إضافة تخصّص آخر تحتاج أساساً إلى بيانات جديدة.',
            ],
            [
              'ما الذي ينقص بعد؟',
              'تخصّص ثانٍ، واختبار مع طلاب آخرين، والتشغيل الفعلي. وما زلت أقارن بكشف الدرجات يدوياً.',
            ],
          ],
        },
      ],
    },
    'phishing-defender': {
      n: 'Phishing Defender',
      z: '2025، بأعلى درجة (1.0)',
      satz: 'لعبة تعليمية تعلّم الأطفال كيف يكتشفون الرسائل المزيّفة.',
      fakten: [
        ['دوري', 'تخطيط وتطوير بمفردي'],
        ['المدة', '12 أسبوعاً في الفصل الثالث'],
        ['التقنيات', 'Java 17 وSwing من دون محرّك ألعاب'],
        ['النتيجة', 'أعلى درجة (1.0)'],
      ],
      links: [
        ['تنزيل اللعبة', SPIEL],
        ['الشيفرة على GitHub', `${GH}PhishingDefender`],
        ['حالات الاستخدام (PDF بالألمانية)', FAELLE],
      ],
      teile: [
        {
          art: 'film',
          h: 'حقيقية أم مزيّفة؟ الوقت يمضي.',
          p: 'ثلاثة مستويات وثلاث محاولات. من يجيب خمس مرات متتالية بشكل صحيح يحصل على مكافأة الجدار الناري: وقت أطول ونقاط مضاعفة.',
          datei: 'phishing-spiel',
        },
        { art: 'spiel', h: 'جرّب بنفسك', p: 'ثلاث رسائل. أيّها حقيقية؟' },
        {
          art: 'vergleich',
          h: 'من الورق إلى اللعبة',
          p: 'بدأ كل شيء برسم بقلم الرصاص، وبقي التصميم كما هو تقريباً.',
          a: 'رسم يدوي لشاشة اللعبة',
          b: 'شاشة اللعبة النهائية',
        },
        {
          art: 'fragen',
          h: 'ما تعلّمته',
          liste: [
            [
              'كيف تنجز العمل في 12 أسبوعاً؟',
              'فكرة اللعبة أولاً ثم كل ما عداها. كانت كل وظيفة مبنية على حالة استخدام وصفتها مسبقاً.',
            ],
            [
              'ما الذي كان صعباً؟',
              'مكتبة Java Swing قديمة وتخطيطها يفاجئك كثيراً. لذلك كتبت مكوّنات خاصة للتمرير والحركة السلسة.',
            ],
            ['كيف بُنيت الشيفرة؟', 'البيانات والمنطق والعرض منفصلة (MVC)، وهناك أصناف خاصة بالإعدادات والصوت والنقاط.'],
          ],
        },
      ],
    },
    'agentic-software-engineering': {
      n: 'Agentic Software Engineering',
      z: '2026، بحث دراسي',
      satz: 'هل يستطيع الذكاء الاصطناعي اختبار البرمجيات وحده؟',
      fakten: [
        ['النوع', 'بحث دراسي في Hochschule Hannover كتبه طالبان'],
        ['الجزء الخاص بي', 'المقدمة والأسس وحالة البحث العلمي'],
        ['المدة', 'سُلّم في مايو 2026'],
      ],
      links: [],
      teile: [
        {
          art: 'anteil',
          h: 'سطران من كل 100',
          p: 'هذا ما اختبره أفضل نموذج في دراسة شملت 111 مشروع Java حقيقياً. كانت الاختبارات مقبولة للدوال الصغيرة، لكن الأداء انهار أمام ملايين الأسطر.',
          wert: 2,
          von: 'المصدر: Siddiq et al.، معيار SF110، نموذج Codex',
        },
        {
          art: 'fluss',
          h: 'ما يساعد: إجراء ثابت',
          p: 'فشلت اختبارات كثيرة بسبب أخطاء بسيطة. وتحسّنت النتائج عندما أُعيدت رسائل الخطأ إلى النموذج.',
          schritte: [
            ['الكتابة', 'ينشئ النموذج اختباراً.'],
            ['التنفيذ', 'يفحصه المترجم البرمجي.'],
            ['الإرجاع', 'تعود رسالة الخطأ إلى النموذج.'],
            ['التصحيح', 'يحسّن اختباره بنفسه.'],
          ],
        },
        {
          art: 'text',
          h: 'الوكلاء يحتاجون إلى مهام واضحة',
          p: 'يصف الجزء الثاني من البحث نموذج SASE: مهام دقيقة، وبيئات منفصلة للإنسان والآلة، وفي النهاية دليل على صحة الاختبارات.',
        },
        {
          art: 'text',
          h: 'إجابتنا',
          p: 'ليس وحده بعد. يصبح الذكاء الاصطناعي موثوقاً مع إجراءات ثابتة وإنسان يراجع ويقرّر.',
        },
      ],
    },
    'community-software': {
      n: 'برنامج المجتمع',
      z: 'من 2021 إلى 2023',
      satz: 'نظام متعدد اللاعبين لعدة مئات من المستخدمين النشطين، طوّرته وأدرت تشغيله.',
      fakten: [
        ['دوري', 'التطوير والتشغيل والدعم التقني'],
        ['المدة', 'من يناير 2021 إلى سبتمبر 2023'],
        ['التقنيات', 'Lua, JavaScript, MySQL, Git'],
      ],
      links: [],
      teile: [
        {
          art: 'text',
          h: 'عندما يلعب الجميع معاً',
          p: 'كثرة اللاعبين تعني استعلامات كثيرة في وقت واحد. حافظ الوصول غير المتزامن والفهارس المناسبة والتخزين المؤقت على سلاسة النظام.',
        },
        {
          art: 'fluss',
          h: 'الاختبار أولاً ثم النشر',
          p: 'لا تُجرى التجارب على نظام يعمل. لذلك سلك كل تحديث الطريق نفسه.',
          schritte: [
            ['التطوير', 'تُبنى الوظائف الجديدة بعيداً عن التشغيل.'],
            ['الاختبار', 'بيئة منفصلة تكشف الأخطاء مبكراً.'],
            ['التوثيق', 'يعرف فريق الإشراف ما الذي سيتغيّر.'],
            ['النشر', 'مع إدارة الإصدارات عبر Git.'],
          ],
        },
        {
          art: 'text',
          h: 'الدعم جزء من العمل',
          p: 'جاءت الطلبات من المجتمع مباشرة فحوّلتها إلى وظائف. أما الأخطاء المبلّغ عنها فأعدت إنتاجها وحدّدت سببها وأصلحتها.',
        },
      ],
    },
    'diese-website': {
      n: 'هذا الموقع',
      z: 'منذ 2025',
      satz: 'ثلاث لغات وصورة ذات عمق ومساعد لا يقول إلا ما يعرفه.',
      fakten: [
        ['التقنيات', 'Astro, TypeScript, WebGL, Gemini'],
        ['اللغات', 'الألمانية والإنجليزية والعربية من اليمين إلى اليسار'],
        ['المبدأ', 'بلا تتبّع وبلا ملفات تعريف ارتباط'],
      ],
      links: [],
      teile: [
        {
          art: 'fluss',
          h: 'كيف تنشأ الإجابة',
          p: 'لا يجوز للمساعد أن يختلق شيئاً، لذلك يمرّ كل سؤال بهذا الطريق.',
          schritte: [
            ['الفحص', 'مصدر الطلب وطوله وتكراره.'],
            ['البحث', 'في حقائق معتمدة عنّي فقط.'],
            ['الإجابة', 'إذا تعطّل نموذج يتولّى التالي المهمة.'],
            ['المراجعة', 'تُستبعد الإجابات غير المكتملة.'],
          ],
        },
        { art: 'chat', h: 'اطرح عليه سؤالاً', p: 'اسأله عن عملي أو مشاريعي أو عمّا لا يعرفه.', knopf: 'فتح المساعد' },
        {
          art: 'fragen',
          h: 'تفاصيل أخرى',
          liste: [
            [
              'لماذا تتحرّك الصورة؟',
              'هي صورة عادية مع خريطة عمق. تزيح بطاقة الرسوميات النقاط قليلاً فتبدو الصورة مجسّمة.',
            ],
            ['ماذا تحفظ المحادثة؟', 'لا شيء هنا. يُرسل السؤال إلى Google Gemini، ويختفي السجل عند إغلاق الصفحة.'],
            [
              'كيف تُترجم النصوص؟',
              'لكل لغة صفحاتها الخاصة. هكذا تجد محركات البحث اللغات الثلاث، وتُعرض العربية فعلاً من اليمين إلى اليسار.',
            ],
          ],
        },
      ],
    },
  },
};
