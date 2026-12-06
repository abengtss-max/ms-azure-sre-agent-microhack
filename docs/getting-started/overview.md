---
title: Meet Aetherion
mh_step: meet-aetherion
mh_phead:
  eyebrow: Get ready · 2 of 3 · about 4 min read
  title: Meet Aetherion AirOps
  lead: A fictional airline operations platform on Microsoft Azure. It runs flight operations, crew scheduling, check-in, baggage tracking and the dashboards controllers watch every shift.
  art_path: assets/storyboard/img-intro-0.webp
  art_alt: "Sam and Aria at the start of a shift in the Aetherion Global Operations Center, with every service healthy"
  art_w: 1280
  art_h: 853
  chips:
    - { text: "Tier 0: the most business-critical services", icon: triangle-alert, kind: warn }
    - { text: Fictional and safe, icon: shield-check, kind: done }
---

## Why it matters { #why-it-matters }

It’s one of the most important services: when it slows down, aircraft don’t leave on time. Slow check-in leaves passengers waiting at the gate. A crew-scheduling outage means nobody can confirm who’s allowed to fly.

Today you join as the new reliability team. You run a shift in the Global Operations Center and use Azure SRE Agent to investigate and fix incidents. You decide what it may do, and when.

!!! note "A safe place to practice"
    This is a learning platform. It doesn’t control real aircraft, and every fault is added on purpose.

## Who you’ll work with

You meet them as the day goes on. You don’t need to remember them now.

<div class="grid cards cast-cards" markdown>

-   ![Portrait of Sam Rivera](../assets/cast/sam.webp){ .cast-portrait loading=lazy }

    __Sam Rivera__ · Reliability engineer

    ---

    This is you: your first week in the Global Operations Center.

-   ![Portrait of Aria, the Azure SRE Agent](../assets/cast/aria.webp){ .cast-portrait loading=lazy }

    __Aria__ · Azure SRE Agent

    ---

    Your AI teammate, called “the agent” in the challenges. You onboard it in Challenge 1 and decide what it may do.

-   ![Portrait of Elena Vasquez](../assets/cast/elena.webp){ .cast-portrait loading=lazy }

    __Elena Vasquez__ · Operations director

    ---

    Wants incidents fixed safely, with a person approving each step, and explained in business terms.

-   ![Portrait of Marco Bianchi](../assets/cast/marco.webp){ .cast-portrait loading=lazy }

    __Marco Bianchi__ · Crew duty manager

    ---

    Can’t release a flight until he knows which crew are rested and allowed to fly.

-   ![Portrait of Priya Nair](../assets/cast/priya.webp){ .cast-portrait loading=lazy }

    __Priya Nair__ · FinOps analyst

    ---

    Watches what the platform and the agent cost.

</div>

## The shift ahead

| # | Challenge | What you practice |
|---|---|---|
| 1 | Onboard and baseline | Connect the agent, record a healthy baseline, save a live report and schedule a daily check |
| 2 | Detect and investigate | Find the likely cause of a slowdown without changing anything |
| 3 | Controlled recovery | Fix the same incident, approving the change |
| 4 | Autonomous recovery and Sev1 plan | Let the agent fix a fault alone, then set up the Sev1 plan |
| 5 | Final major incident | See what the agent fixed on its own, then lead the rest of the recovery |
| 6 | Leadership briefing | Explain what happened and hand over an RCA |

Finished early? Extra A gives the agent Aetherion’s runbooks. Extra B builds a specialist subagent and a skill.

## Five rules for the day

- Do the challenges in order. Challenge 3 continues Challenge 2, and Challenge 5 needs the plan from Challenge 4.
- Start each challenge with `start-challenge.ps1` and finish with `check-challenge.ps1`. A pass ends with “Pass: Challenge N is done.” Some checks ask you to confirm things yourself; answer honestly.
- In most challenges, the Start command breaks something on purpose. Finding out why is your job.
- Let the agent do the work. Use `kubectl` only to look; the agent does the fixing.
- Keep your [shift log](../help/shift-log.md) up to date. Later challenges need it.

!!! success "Your shift starts now"
    The Operations Center is green, Aria is waiting, and nothing is broken yet. Find out what healthy looks like before something isn’t.

    [Next: Meet the SRE Agent](sre-agent-fundamentals.md){ .md-button .md-button--primary }
