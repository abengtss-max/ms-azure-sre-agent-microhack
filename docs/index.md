---
template: home.html
title: Home
hide:
  - navigation
  - toc
mh_hero_title: Keep an airline flying with your
mh_hero_highlight: AI reliability teammate
mh_hero_lead: >-
  You're the new reliability team at Aetherion AirOps, a fictional airline. Over six hands-on
  challenges you work with Azure SRE Agent in your own Azure subscription. First you guide it.
  Then you let it fix things on its own, within limits you set.
mh_hero_facts:
  - { icon: list-checks, text: 6 challenges }
  - { icon: clock, text: "About 3–4 hours, plus setup" }
  - { icon: key, text: Your own Azure subscription }
mh_hero_start: getting-started/environment/
mh_hero_image: assets/storyboard/img-home.webp
mh_hero_alt: "Sam, the new reliability engineer, and Aria, the AI teammate, in the Aetherion Global Operations Center at the start of a quiet shift. Speech bubbles: “My first shift: let’s keep Aetherion flying.” “I’m Aria, your Azure SRE Agent. You decide what I may change.”"
mh_hero_w: 1280
mh_hero_h: 853

mh_stages_title: Four stages, one shift
mh_stages_lead: "Do them in order: later challenges reuse what you set up earlier."
mh_stages:
  - icon: terminal
    title: Set up
    text: Copy the app repository, sign in, and run one script that builds your environment.
    chip: Script runs about 15 to 20 min
  - icon: users
    title: Meet the team and the agent
    text: Meet Aetherion AirOps, the people you work with, and the two controls you use all day.
    chip: About 7 min read
    chip_icon: book-open
  - icon: list-checks
    title: Six challenges
    text: Onboard the agent, investigate, recover with approval, let it act alone, lead a major incident and brief leadership.
    chip: About 3–4 hours
  - icon: power-off
    title: Finish and switch off
    text: Turn off the Sev1 plan, the daily check and your GitHub access, then tell us how it went.
    chip: 2-minute feedback
    chip_icon: message-square

mh_needs_title: Check you have everything
mh_needs_lead: Five minutes now saves a blocked setup later.
mh_needs:
  - text: An Azure subscription from your facilitator
    note: You are Owner of it. Keep its subscription ID ready.
  - text: A GitHub account
    note: You copy the app repository into your own private repository.
  - text: PowerShell 7, Azure CLI, kubectl, Helm and Git
    note: "Set up shows you how to install them on Windows, step by step. Or install nothing: use a GitHub Codespace or a ready-made Docker setup (the Dev container tab)."
  - text: PowerPoint
    note: To open the leadership deck you create in Challenge 6.
  - text: A text file for your shift log
    note: Later challenges need values you note early.
    link: help/shift-log/
    link_text: Get the template
mh_good_to_know:
  - icon: bot
    lead: Azure SRE Agent
    text: investigates incidents, explains the likely cause with evidence and fixes them.
  - icon: shield-check
    lead: A safe place to practice.
    text: Nothing controls real aircraft, and every fault is added on purpose.
  - icon: cloud
    lead: Your own environment.
    text: Everything runs in your subscription, and your facilitator removes it after the session.
  - icon: lock
    lead: Progress stays in this browser.
    text: Nothing is sent anywhere.
    link: reference/privacy/
    link_text: Privacy

mh_cards_title: "Your shift: six challenges"
mh_cards_lead: Each one uses what you did before. Challenge 3 continues Challenge 2, and Challenge 5 needs the plan from Challenge 4.
mh_cards_action: { text: Read the story, link: getting-started/overview/ }

mh_moves_title: The same three moves each time
mh_moves:
  - icon: play
    title: Start it
    text: "Run <code>start-challenge.ps1 N</code>. It sets up the incident but doesn't say what broke: finding it is your job."
  - icon: sparkles
    tone: auto
    title: Work with the agent
    text: "Follow the numbered steps and paste the prompts. Use kubectl only to look; the agent does the fixing."
  - icon: circle-check
    tone: ok
    title: Check it
    text: "Tick the \"You're done when\" list, run <code>check-challenge.ps1 N</code>, then mark the challenge complete."

mh_help_title: Stuck? Help is one click away
mh_help:
  - icon: book-open
    title: How-to guides
    text: Short, click-by-click guides. Each challenge links to the ones it needs.
    link: help/
  - icon: life-buoy
    tone: warn
    title: Troubleshooting
    text: Find what you see on screen, then follow the fix.
    link: reference/troubleshooting/
  - icon: users
    tone: ok
    title: Your facilitator
    text: Say which step failed and what the error says. Never share your settings file, tokens or cluster sign-in file (kubeconfig).
    link: reference/troubleshooting/#still-stuck
---
