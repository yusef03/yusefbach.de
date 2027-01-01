---
titel: "Architecture before syntax"
unter: "Why I never reach for the framework first."
suche: "Which framework should we use? Yusef Bach starts with the problem instead and explains why architecture comes before the first line of code."
datum: 2026-05-30
minuten: 3
hinweis: true
---

When someone starts a new project, the first question is usually: *"Which framework should we use?"* React? Next.js? Vue? The framework gets declared as the architecture before any problem has even been understood.

My approach is different. I start with questions, not tools.

## What's the actual problem?

When I built this portfolio, I could have used React. It would have been faster — components, state management, everything ready-made. Instead, I chose Vanilla TypeScript. Not out of principle, but as a deliberate decision: I wanted to understand how things work, not just how to use them.

The result? I now know exactly how an IntersectionObserver works, how Web Components are structured, how to build an i18n engine from scratch. No framework magic. Just code I fully understand.

## The foundation decides everything

With StudyNexus, my SaaS platform for students, the first question wasn't "React or Vue" either. It was: What data do we need? How does it relate? What happens when a user changes their schedule — which other parts of the system need to react?

Only once those questions are answered does the technology choice make sense. FastAPI for the async API, PostgreSQL for the relational structure, Docker Compose so development and production are identical. Every decision follows from the problem, not from the trend.

## When do I reach for a framework?

Whenever the problem demands it. The admin panel for this portfolio is built with Next.js — because Server Components, auth middleware, and API routes make sense there. That wasn't a default choice, it was a reasoned one.

The difference: I choose tools deliberately, not reflexively.

## The paradox

Those who choose the framework first only learn the framework. Those who understand the problem first learn computer science.

And in the end, a framework is just a tool. Tools change. Understanding stays.
