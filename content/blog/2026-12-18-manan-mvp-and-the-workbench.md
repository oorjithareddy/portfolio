---
title: Manan goes from idea to prototype, and the portfolio becomes a workbench
date: 2026-12-18
summary: I built and deployed the first version of Manan, a private AI self-care companion, in a day, then made it safer to share. I also rebuilt this portfolio from scratch and redesigned it.
tags: [shipping, safety, frontend, three.js]
projects: [manan]
draft: true
---

<!-- DRAFT written from my repository history this week. Check it, add your Vensora and Wonderfoundry updates, then change `draft: true` to `draft: false`. -->

## This week in one paragraph

Two things took most of the week. First, **Manan**, a self-care web app I had been thinking about for a while, went from an empty repository to a deployed prototype. Second, I rebuilt this **portfolio** as a Next.js site and then redesigned it so the site itself shows the kind of frontend work I enjoy.

## What I worked on

### Manan: a private, AI-guided self-care companion

Manan (मनन, "reflection") is built for India. It has mood check-ins, calming tools, short self-guided programs, a journal and an AI companion. It has no accounts and no human counsellors, and personal data stays on the device.

- **The MVP:** an AI companion with three modes (Listen, Reframe, Calm), one-tap mood check-ins with a 14-day chart, breathing and grounding tools that work without AI, 7-day programs, and a private journal, in English and Hindi.
- **A safety layer first:** every chat message goes through a server-side crisis check *before* the model sees it. It covers English, Hindi (Devanagari) and Hinglish, and points the person to Tele-MANAS (14416) and emergency services (112). The model's reply is checked again on the way out.
- **Fixing the AI chat:** the app defaults to a current Gemini model and falls back to a second one if the first is unavailable. It accounts for "thinking" tokens in the output budget, and its key and quota errors are clearer.
- **Getting ready to share it:** rate limiting on Upstash Redis with salted, hashed IPs and a global daily cap, a privacy policy and terms, and a first-visit notice with an 18+ check.

### This portfolio

- Moved from a static HTML page to **Next.js on Vercel**, with case studies written from each project's actual code.
- Redesigned it as **"The Workbench"**: a toy-brick 3D desk built procedurally in Three.js, retro OS windows, pixel-art icons, and GSAP-driven transitions.
- Added live demo links for Vensora and Wonderfoundry, and Manan as a new case study.

<!-- Add: Vensora this week -->
<!-- Add: Wonderfoundry this week -->

## What shipped

- Manan prototype: [manan-sepia.vercel.app](https://manan-sepia.vercel.app/)
- The new portfolio, with this weekly log

## What I learned

Putting the crisis check **before** the model, rather than asking the model to behave, made the safety behaviour testable. It's now plain code with unit tests, and it doesn't depend on a prompt.

## Next week

- [ ] Manan: more Indian languages, each with its own crisis patterns and tests
- [ ] Manan: move the AI to a paid tier before any wider launch
- [ ] Portfolio: add my resume PDFs and connect my own domain
