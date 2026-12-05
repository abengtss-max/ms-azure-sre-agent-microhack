---
title: Onboard and baseline
description: Set up the agent, record a healthy baseline and save a live report for later incidents.
mh_step: "1"
mh_challenge: 1
mh_story: "Your first shift starts quiet. You and Aria use it to learn what healthy looks like. Nothing is broken yet. You create the agent, connect it to your app, and write down today's normal numbers. Later you compare against them."
mh_story_image: assets/storyboard/img-challenge-1.webp
mh_story_alt: "Sam and Aria at the start of a quiet shift in the Global Operations Center. Speech bubbles: “First job: learn what ‘healthy’ looks like.” “In Review mode, I ask you before I change anything in Azure.”"
mh_goal: Set up the agent, record a baseline and save a live report.
mh_mode: Review
mh_access: reads Azure, can change the cluster
mh_tags:
  - { text: No fault added, icon: circle-check }
mh_card: Set up the agent and record what healthy looks like.
---

<div class="mh-stage mh-stage--start" markdown>

## Start { #start }

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\start-challenge.ps1 1
```

It breaks nothing: it connects your terminal to the cluster, prints a short briefing and records when you started. If a service isn’t green, run `.\scripts\reset-environment.ps1`.

</div>

<div class="mh-stage mh-stage--do" markdown>

## Do <span id="prompt"></span><span id="prompts"></span><span id="baseline-prompt"></span><span id="report-prompt"></span> { #steps }

<div class="mh-part" markdown>

### <span class="mh-part__tag">Part A</span> Create and connect your agent { #part-a-create-and-connect-your-agent }

!!! warning "Keep access narrow"
    Create a GitHub token for your app copy first: the GitHub sign-in asks for all your repositories. Connect only that copy and `rg-aetherion`. When you open the agent, a **Team onboarding** chat can start by itself. If it shows **Grant permissions** cards, select **Cancel**. [Guide: Use a token](../help/connect-agent.md#use-a-token){ .mh-guide }

1. Open [sre.azure.com](https://sre.azure.com/) with the account that owns your subscription and select **Create agent**. Pick your subscription and `rg-aetherion`. [Guide: Create agent](../help/create-agent.md){ .mh-guide }
2. Keep the model provider **OpenAI (1x) · Preferred**: it keeps your data in the EU. Leave Agent mode on **Review**.
3. After deployment, the agent opens on its setup page. Select **Full setup**.
4. Connect your app copy with the token (**PAT**), the `aetherion-law` workspace and **Reader** on `rg-aetherion`. [Guide: Connect your agent](../help/connect-agent.md){ .mh-guide }

</div>

<div class="mh-part" markdown>

### <span class="mh-part__tag">Part B</span> Baseline and live report { #part-b-baseline-and-live-report }

1. Start a new chat and paste the baseline prompt. Copy the time and values into your [shift log](../help/shift-log.md). Chats rename themselves, so also write the chat's new name in your shift log.

    ```text { .mh-prompt title="Baseline prompt · paste into a new chat" }
    Generate a healthy baseline for the aetherion namespace: services, ready
    replicas, PostgreSQL, Redis and API dependencies, booking and Flight Ops
    latency, and signals to watch. Cite the data, time window and UTC timestamp.
    Make no Azure resource changes.
    ```

2. Select **Live reports** → **New report** and paste the report prompt. Allow only tools that read data. [Guide: Create a live report](../help/live-report.md#create-it){ .mh-guide }

    ```text { .mh-prompt title="Report prompt · paste into the new report chat" }
    Create a live report named "Aetherion Operations Baseline". Use only my
    connected read-only sources for rg-aetherion and aetherion-law. For each
    service, show request count, failure rate and p95 duration for the last
    30 minutes, with trend charts, a service table and a time-range selector.
    Show when the data was retrieved. Reload should only fetch data, with no
    AI analysis. Mark missing data as missing, never as healthy.
    ```

3. Open the saved report, select **Reload** (the round arrow at the top right) and check two values against Application Insights. [Guide: Check a value](../help/verify-yourself.md#a-value-in-application-insights){ .mh-guide }

</div>

<div class="mh-part" markdown>

### <span class="mh-part__tag">Part C</span> Daily health check { #part-c-daily-health-check }

1. In your baseline chat, paste the prompt:

    ```text { .mh-prompt title="Prompt · paste into your baseline chat" }
    Schedule this health check daily at 08:00 UTC and report drift.
    ```

2. Check the task is **On** under **Automation** → **Scheduled tasks**. [Guide: Schedule a check](../help/schedule-health-check.md){ .mh-guide }

</div>

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work <span id="check-your-work"></span> { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] the agent has OpenAI, Review mode and three connections
- [ ] your shift log has the baseline time and values
- [ ] your live report reloads with current data
- [ ] the 08:00 UTC health check is On

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 1
```

<p class="mh-done__expect">The check ends with <code>Pass: Challenge 1 is done.</code> Answer any y or n questions honestly.</p>

<div class="mh-done__actions"></div>

<p class="mh-keep"><strong>Keep for later:</strong> baseline chat, values and report link, in your shift log.</p>

</div>

<p><a class="mh-nextcard" href="../02-detect-and-investigate/"><small>Next</small><b>Challenge 2 · Detect and investigate</b><span>Find why check-in is slow, changing nothing.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If you're stuck { #stuck }

??? tip "Hints"
    - Ask the agent which repositories and logs it can see. Expect your app copy and `aetherion-law`.
    - Check replica counts yourself with `kubectl get deploy -n aetherion`.
    - Creating or editing a report uses agent units (AAUs). A data-only reload doesn’t.
    - Learn more: [Create and set up](https://learn.microsoft.com/en-us/azure/sre-agent/create-and-set-up) · [Live reports](https://learn.microsoft.com/en-us/azure/sre-agent/live-reports) · [Scheduled tasks](https://learn.microsoft.com/en-us/azure/sre-agent/create-scheduled-task)

??? bug "Something isn't working"
    - Agent name rejected: its first 15 characters must be unique and differ from the resource group name.
    - GitHub asks for all repositories: stop, and use a token for your one repository. [Guide: Use a token](../help/connect-agent.md#use-a-token){ .mh-guide }
    - Log connector name rejected: remove the spaces, for example `aetherion-app-logs`.
    - The schedule shows 09:00: the portal uses local time, so 08:00 UTC appears as 09:00 at GMT+1.

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
