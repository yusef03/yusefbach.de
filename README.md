<div align="center">

<a href="https://yusefbach.de/en/"><img src="docs/images/home.webp" alt="Home page of yusefbach.de with a portrait between the words Yusef and Bach" width="860"></a>

# yusefbach.de

**My personal website.**<br>
Three languages, one AI assistant, about 4 KB of JavaScript on the home page.

[![Live](https://img.shields.io/badge/live-yusefbach.de-ffc845?labelColor=2a2d33)](https://yusefbach.de/en/)
[![Astro](https://img.shields.io/badge/Astro-7-454a53?labelColor=2a2d33&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-454a53?labelColor=2a2d33&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Languages](https://img.shields.io/badge/languages-DE%20%C2%B7%20EN%20%C2%B7%20AR-454a53?labelColor=2a2d33)](https://yusefbach.de/ar/)

[What it does](#what-it-does) · [How it works](#how-it-works) · [The assistant](#the-assistant) · [Security](#security-and-privacy) · [Run it](#run-it-locally)

</div>

## What it does

**It explains my work instead of listing it.** I build systems in which AI agents take over entire processes. As you scroll, one agent becomes a team, automation connects it, and governance keeps it safe.

<p align="center">
<img src="docs/images/agents.webp" alt="Scrolling scene: one agent, several agents working together, automation, governance" width="860">
</p>

| | |
| --- | --- |
| **Three languages** | German, English and Arabic, with the full layout running right to left in Arabic |
| **A portrait with depth** | A depth map and WebGL let the photo react to movement. Without WebGL, or with reduced motion, it stays a photo |
| **An assistant** | Answers questions about my work in the visitor's language |
| **Case studies** | What I built, which decisions I made and what I learned from them |
| **Any screen** | Checked in ten sizes, from small phones to wide desktops |

<p align="center">
<img src="docs/images/phones.webp" alt="The home page in German, English and Arabic on a phone, and a conversation with the assistant" width="860">
</p>

## How it works

```mermaid
%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#2a2d33", "primaryTextColor": "#ffffff", "primaryBorderColor": "#454a53", "lineColor": "#8b919b"}}}%%
flowchart LR
    V([Visitor]) --> S[Static pages<br>DE, EN, AR]
    V --> F[Firewall<br>rate limit]
    F --> C[Chat endpoint<br>checks every request]
    K[(Facts about me<br>one Markdown file)] --> C
    C --> G[Gemini<br>three models]
    G --> V
    classDef akzent fill:#ffc845,stroke:#ffc845,color:#17191d
    class C akzent
```

- **Static first.** All pages are built ahead of time with Astro. The chat is the only part that runs on a server, so the site stays up even if the AI is down.
- **No UI framework.** Plain TypeScript and CSS cover everything, which keeps the home page at about 4 KB of compressed JavaScript.
- **Old links still work.** Addresses from the previous version redirect to their new place.

## The assistant

An assistant on a personal website has one job: say what is true and admit what it does not know.

- **Facts live in one file.** The assistant may only use what is written there. If something is missing, it says so and gives my e-mail address.
- **It adapts to the reader.** Recruiters get role and impact first, developers get architecture, beginners get everyday words.
- **It picks the language itself.** The question decides. The page language only counts if the question leaves it open.
- **It does not wait for a slow model.** If the first model takes more than 3.5 seconds or fails, the next one starts as well. The first complete answer wins.

## Security and privacy

| | |
| --- | --- |
| **API key** | Stays on the server and never reaches the browser |
| **Requests** | Only from the site itself, with limits on size, format and frequency |
| **Answers** | Shown as plain text, so a reply can never run code on the page |
| **Browser** | Strict Content Security Policy, HSTS, no embedding in other sites |
| **Privacy** | No cookies, no tracking, no ads, fonts hosted on the site |

Found a problem? Write to [kontakt@yusefbach.de](mailto:kontakt@yusefbach.de).

## Run it locally

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`. The assistant also needs a `GEMINI_API_KEY` in the environment. Everything else works without it.

My address, my CV and the assistant's full facts are not part of this repository. Short examples take their place.

| Path | Content |
| --- | --- |
| `src/content/` | All texts, case studies and the assistant's facts |
| `src/components/` | Sections of the site, including the agent scene and the chat |
| `src/lib/` | Assistant, portrait and motion |
| `src/pages/` | Routes for all three languages and the chat endpoint |

## Rights

© Yusef Bach. You are welcome to read the code and learn from it. Photos, texts and design may not be reused.

<div align="center">

[Website](https://yusefbach.de/en/) · [LinkedIn](https://www.linkedin.com/in/yusef-bach) · [StudyNexus](https://github.com/yusef03/studynexus)

</div>
