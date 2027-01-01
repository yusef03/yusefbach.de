// Kurztexte der Projektseiten für Suchmaschinen und Linkvorschauen (höchstens etwa 160 Zeichen).
import type { Lang } from './texte';
import type { Slug } from './seiten';
export const suche: Record<Lang, Record<Slug, string>> = {
  de: {
    studynexus:
      'StudyNexus von Yusef Bach: Noten, Studienplan und Fristen in einer Web-App für Angewandte Informatik in Hannover. Gebaut mit Next.js und FastAPI.',
    'phishing-defender':
      'Phishing Defender ist ein Lernspiel von Yusef Bach, das Kindern zeigt, wie man gefälschte E-Mails erkennt. Entwickelt in Java, Note 1,0.',
    'agentic-software-engineering':
      'Kann KI Software allein testen? Seminararbeit mit Yusef Bach als Mitautor über KI-Agenten, automatische Tests und klare Aufträge.',
    'community-software':
      'Mehrspielersystem mit mehreren hundert aktiven Nutzern: Yusef Bach über Entwicklung, Betrieb und Support mit Lua, JavaScript und MySQL.',
    'diese-website':
      'Wie yusefbach.de entstanden ist: Astro und TypeScript, drei Sprachen, ein räumliches Foto und ein KI-Assistent, der sich nichts ausdenken darf.',
  },
  en: {
    studynexus:
      'StudyNexus by Yusef Bach: grades, study plan and deadlines in one web app for Applied Computer Science in Hanover. Built with Next.js and FastAPI.',
    'phishing-defender':
      'Phishing Defender is a learning game by Yusef Bach that shows children how to spot fake emails. Built in Java, awarded the top grade.',
    'agentic-software-engineering':
      'Can AI test software on its own? A seminar paper co-written by Yusef Bach at Hannover University of Applied Sciences on AI agents and automated tests.',
    'community-software':
      'A multiplayer system with several hundred active users: Yusef Bach on development, operations and support with Lua, JavaScript and MySQL.',
    'diese-website':
      'How yusefbach.de was built: Astro and TypeScript, three languages, a photo with depth and an AI assistant that must not make things up.',
  },
  ar: {
    studynexus:
      'تطبيق StudyNexus من يوسف الباش: الدرجات وخطة الدراسة والمواعيد في تطبيق ويب واحد لطلاب المعلوماتية التطبيقية في هانوفر.',
    'phishing-defender':
      'لعبة Phishing Defender التعليمية من يوسف الباش تعلّم الأطفال كيف يكتشفون الرسائل المزيّفة. طُوّرت بلغة Java.',
    'agentic-software-engineering':
      'هل يستطيع الذكاء الاصطناعي اختبار البرمجيات وحده؟ بحث جامعي شارك يوسف الباش في كتابته عن وكلاء الذكاء الاصطناعي والاختبارات الآلية.',
    'community-software':
      'نظام متعدد اللاعبين لعدة مئات من المستخدمين النشطين: يوسف الباش عن التطوير والتشغيل والدعم باستخدام Lua وJavaScript وMySQL.',
    'diese-website':
      'كيف بُني موقع yusefbach.de: ‏Astro وTypeScript، وثلاث لغات، وصورة ذات عمق، ومساعد ذكي لا يجوز له أن يختلق شيئاً.',
  },
};
