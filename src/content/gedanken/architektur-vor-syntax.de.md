---
titel: "Architektur vor Syntax"
unter: "Warum ich nie zuerst nach dem Framework greife."
suche: "Welches Framework nehmen wir? Yusef Bach fängt lieber mit dem Problem an und erklärt, warum die Architektur vor der ersten Zeile Code kommt."
datum: 2026-05-30
minuten: 3
hinweis: true
---

Wenn jemand ein neues Projekt startet, ist die erste Frage meistens: *„Welches Framework nehmen wir?"* React? Next.js? Vue? Das Framework wird zur Architektur erklärt, bevor irgendein Problem überhaupt verstanden wurde.

Mein Ansatz ist anders. Ich fange mit Fragen an, nicht mit Tools.

## Was ist das eigentliche Problem?

Als ich dieses Portfolio gebaut habe, hätte ich React nehmen können. Es wäre schneller gegangen — Komponenten, State Management, alles fertig. Stattdessen habe ich Vanilla TypeScript gewählt. Nicht aus Prinzip, sondern aus einer bewussten Entscheidung: Ich wollte verstehen, wie Dinge funktionieren, nicht nur wie man sie benutzt.

Das Ergebnis? Ich weiß heute genau, wie ein IntersectionObserver funktioniert, wie Web Components aufgebaut sind, wie eine i18n-Engine von Grund auf gebaut wird. Kein Framework-Magic. Nur Code, den ich vollständig verstehe.

## Das Fundament entscheidet alles

Bei StudyNexus, meiner SaaS-Plattform für Studierende, war die erste Frage auch nicht „React oder Vue". Sondern: Welche Daten brauchen wir? Wie hängen sie zusammen? Was passiert, wenn ein Nutzer seinen Stundenplan ändert — welche anderen Teile des Systems müssen reagieren?

Erst wenn diese Fragen beantwortet sind, ergibt die Technologiewahl Sinn. FastAPI für die async API, PostgreSQL für die relationale Struktur, Docker Compose damit Entwicklung und Produktion identisch sind. Jede Entscheidung folgt aus dem Problem, nicht aus dem Trend.

## Wann greife ich dann zum Framework?

Immer dann, wenn das Problem es verlangt. Das Admin Panel für dieses Portfolio ist in Next.js gebaut — weil Server Components, Auth Middleware und API Routes dort Sinn ergeben. Das war keine Standardwahl, das war eine begründete Wahl.

Der Unterschied: Ich wähle Tools bewusst, nicht reflexartig.

## Das Paradoxe

Wer zuerst das Framework wählt, lernt nur das Framework. Wer zuerst das Problem versteht, lernt Informatik.

Und am Ende ist ein Framework nur ein Werkzeug. Werkzeuge wechseln. Verständnis bleibt.
