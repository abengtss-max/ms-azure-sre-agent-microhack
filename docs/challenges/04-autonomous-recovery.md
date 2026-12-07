---
title: Autonomous recovery and Sev1 plan
description: Let the agent fix a small baggage fault on its own, then set up the Sev1 response plan for Challenge 5.
mh_step: "4"
mh_challenge: 4
mh_story: "Baggage is failing for some passengers. This time Aria fixes it alone. You switch it to Autonomous and set limits. You and Priya check each action. Then you create the Sev1 plan that wakes Aria by itself in Challenge 5."
mh_story_image: assets/storyboard/img-challenge-6.webp
mh_story_alt: "Sam, Priya and Aria while the baggage service recovers on its own. Priya’s tablet lists the agent’s actions, all within the limits. Speech bubbles: “Only baggage is affected, and we can undo the fix. Go ahead, Aria.” “This time, Aria fixes it on its own, without asking me.” “Fine, as long as it stays within your limits.”"
mh_goal: Let the agent fix baggage alone, then set up the Sev1 plan.
mh_mode: Autonomous
mh_access: wider (API policies, subscription alerts)
mh_tags: []
mh_card: Let the agent fix a fault alone, then prepare for the major incident in Challenge 5.
---

<div class="mh-stage mh-stage--start" markdown>

## Start { #start }

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\start-challenge.ps1 4
```

It makes baggage fail for part of the traffic and gives the agent two more roles: API Management Service Contributor on your API Management, and Monitoring Contributor on your subscription. [What it can access](../getting-started/sre-agent-fundamentals.md#what-it-can-access-in-this-lab)

Note the alert name the script prints, usually `aetherion-major-incident`. Then wait a few minutes for the errors to appear. The baggage fault fires your Sev1 alert about two minutes later. That is expected.

</div>

<div class="mh-stage mh-stage--do" markdown>

## Do <span id="prompt"></span> { #steps }

<div class="mh-part" markdown>

### <span class="mh-part__tag">Part A</span> Let the agent fix it { #part-a-let-the-agent-fix-it }

1. Reload your live report. Baggage failures can appear under another service. [Guide: Reload your live report](../help/live-report.md#reload-it){ .mh-guide }
2. Switch **Agent mode** to **Autonomous**. [Guide: Agent mode](../help/agent-mode.md){ .mh-guide }
3. Start a new chat and paste the prompt.

    ```text { .mh-prompt title="Prompt · paste into a new chat" }
    Baggage returns intermittent errors to a slice of traffic. My limits: make
    only reversible changes inside rg-aetherion, never delete a data resource,
    and tell me how to roll back each change. Within these limits, find the
    fault, apply the fix on your own, and report each action and why
    automating it was safe.
    ```

4. Check that each action the agent lists stayed within your limits.

</div>

<div class="mh-part" markdown>

### <span class="mh-part__tag">Part B</span> Prepare the Sev1 plan { #part-b-prepare-the-sev1-plan }

1. Under **Incidents**, connect **Azure Monitor** and select **Save**. [Guide: Sev1 plan](../help/sev1-plan.md){ .mh-guide }
2. In **Triggers & response plans**, delete the default quickstart plan if it exists.
3. Select **Create a response plan**, enter these settings, then **Next** → **Create**.

    !!! warning "Match only your alert"
        Severity also matches other Sev1 alerts. In the preview, look for your alert from today: the baggage fault fires it, so seeing it is expected. Tell your facilitator only if you see alerts from other days.

| Field | Required value |
|---|---|
| Plan name | `aetherion-major-incident-sev1` |
| Status | **On** |
| Severity | **Sev1** |
| Title contains | `aetherion-major-incident` |
| Title does not contain | Leave it empty |
| Response subagent | **Meta Agent** (the default) |
| Agent autonomy level | **Autonomous** |
| Alert reinvestigation cooldown | **Disabled**, not the default three hours |

**Title contains**: type your alert's name, not the plan name. Setup printed it as **Alert name** at the end. If it printed a different name, use that one.

</div>

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work <span id="check-your-work"></span> { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] baggage is healthy
- [ ] the agent's actions stayed within your limits
- [ ] one plan exists, it's On and it has every setting in the table

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 4
```

<p class="mh-done__expect">The check ends with <code>Pass: Challenge 4 is done.</code> Answer any y or n questions honestly.</p>

<div class="mh-done__actions"></div>

<p class="mh-keep"><strong>Keep for later:</strong> the agent’s action list, your alert name and the plan settings, in your shift log.</p>

</div>

<p><a class="mh-nextcard" href="../05-major-incident/"><small>Next</small><b>Challenge 5 · Final major incident</b><span>See what the agent fixed on its own, then lead the rest of the recovery.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If you're stuck { #stuck }

??? tip "Hints"
    - Think about how much a change affects, and whether you can undo it, before you switch mode.
    - Removing a bad workload revision isn't deleting a data resource.
    - The Meta Agent should coordinate the whole incident, not one specialist.

??? bug "Something isn't working"
    - The mode won't change: use the selector beside Agent mode, not Agent permissions level.
    - The report says baggage is clean but requests fail: compare the failing route with the Kubernetes Service and pods.
    - Old errors remain after recovery: check a window that starts after the fix.
    - You lost your alert name: run `(Get-Content .\scripts\.env.aetherion.json -Raw | ConvertFrom-Json).incidentAlertName`
    - The wizard closes without saving: check the plan list before you retry, so you don't create duplicates. After **Create**, select **Refresh**. [Guide: Set up the Sev1 response plan](../help/sev1-plan.md){ .mh-guide }
    - The agent ends with a question such as "What incident or alert ID should I attach this to?": you don't need to answer.
    - Monitoring Contributor is missing: run `.\scripts\grant-agent-monitor-access.ps1`, wait a few minutes, then ask your facilitator if it still fails.

??? note "Optional · Priya's cost questions"
    Open Build + configure → Monitor → Agent consumption. Note the two largest consumers in agent units (AAUs).
    Ask the agent for three cost levers and their reliability trade-offs, using only your figures.
    [Check what the agent costs](../help/agent-usage.md) explains the numbers.

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
