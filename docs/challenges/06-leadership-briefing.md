---
title: Leadership briefing
description: Brief non-technical leadership with a short editable PowerPoint deck, and hand over a separate engineering RCA.
mh_step: "6"
mh_challenge: 6
mh_story: "Boarding resumes, but green tiles don't close the incident. You brief Elena and leadership. Nothing is broken now. In your Sev1 thread, Aria turns the evidence it gathered into a six-slide deck for leaders and a root-cause report (RCA) for engineers. You review both and approve them."
mh_story_image: assets/storyboard/img-challenge-8.webp
mh_story_alt: "Sam briefs Elena and airline leadership on the resolved major incident as boarding resumes. Speech bubbles: “Impact, root cause, recovery, and what we’ll do differently.” “Clear enough for the board. Well flown.”"
mh_goal: "Make a leadership deck in PowerPoint and a separate engineering RCA."
mh_mode: Review
mh_access: reads Azure, can change the cluster
mh_tags: []
mh_card: Brief the airline's leaders on what happened.
---

<div class="mh-stage mh-stage--start" markdown>

## Start { #start }

Start this challenge after Challenge 5 has passed. By then the agent's autonomous work is finished and every service is fixed.

!!! warning "First turn your Sev1 plan Off"
    The command changes the passenger load. A few requests can fail and fire your Sev1 alert again, and your plan would start a second investigation. Turn the plan Off before you run the command, so you stay in your Challenge 5 thread. [Guide: Turn the Sev1 plan Off](../help/sev1-plan.md#turn-it-off){ .mh-guide }

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\start-challenge.ps1 6
```

It adds no fault and brings the passenger load back to normal. Continue when every tile in the Operations Center is green.

</div>

<div class="mh-stage mh-stage--do" markdown>

## Do <span id="prompt"></span> { #steps }

1. Switch **Agent mode** back to **Review**, so the agent asks you before it changes anything while it writes the files. Agent mode covers chats only: your response plan has its own setting, which is why it must stay Off. [Guide: Switch agent mode](../help/agent-mode.md){ .mh-guide }
2. Reload your live report. Add the current values to your [shift log](../help/shift-log.md). [Guide: Reload your live report](../help/live-report.md#reload-it){ .mh-guide }
3. Open your Challenge 5 thread: **Incidents**, your alert, then **Full page**. Pick the row from the day of Challenge 5.

    !!! info "Stay in the Sev1 thread"
        A new chat doesn't hold the evidence the agent gathered.

4. Paste the prompt. It is complete: you add nothing.

    ```text { .mh-prompt .mh-prompt--long title="Prompt · paste into your Sev1 thread" }
    Write the close-out for the major incident in this thread, for Aetherion
    AirOps airline leadership and for the engineers who take over. Use only
    the evidence in this thread, plus read-only Activity Log queries. Base
    every figure, time and cause on that evidence. If something was not
    measured, say so once, in plain words, instead of using
    a placeholder. Make no resource changes and publish nothing.

    Create two separate files and save both as downloads.

    1. A leadership deck: an editable PowerPoint (.pptx) of 6 slides for
    non-technical executives. Answer in order: what happened and the passenger
    impact; are we stable now; why it happened; how we recovered, with a
    simple timeline of the key moments; could it happen again; what happens
    next. Use outcome-led titles, plain language, little text and traffic-light
    status. Keep symptom, root cause, recovery and permanent fix separate, and
    facts apart from risks and actions. Show each corrective action with a
    proposed owner (a team) and a proposed target date within 30 days. End
    with the decision you ask leadership to make, or "For information only".
    No placeholders, commands or technical terms such as p95, replicas or
    rollout on the slides. Put the technical evidence in the speaker notes.

    2. A complete engineering RCA handover: symptom, root cause, mitigation,
    permanent fix, and the remediation steps. For each fault, give the numbered
    steps taken to recover, in order, each with the change made, how it was
    verified and how to roll it back. Then give the numbered steps still needed
    to remediate it permanently, each with an owner, due date, status and the
    check that proves it worked. Also cover recovery validation, remaining
    risks, evidence gaps, what could cause a repeat, rollout history with
    change causes, and API Management Activity Log evidence for the policy
    change. Explain that in-cluster changes may not appear in the Activity Log.

    Don't use the Challenge 2 and Challenge 5 exercise times unless you say they
    are one sample from one team, not a benchmark.
    ```

5. Download both files and open the deck. Check it against the [leadership deck checklist](../help/leadership-deck.md). The files can contain your sign-in name and Azure IDs, so keep them inside the lab. [Guide: Download a file from chat](../help/download-file.md){ .mh-guide }
6. Check the RCA holds the technical detail and the deck holds none.

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work <span id="check-your-work"></span> { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] the platform is healthy
- [ ] the deck is an editable `.pptx` of six plain-language slides with no commands or placeholders, ending in a decision
- [ ] every figure comes from the evidence: what wasn't measured is said once, in words, and each action has a proposed owner and date
- [ ] the RCA is a separate file with ordered remediation steps, verification, rollback, remaining risks and evidence gaps

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 6
```

<p class="mh-done__expect">The check ends with <code>Pass: Challenge 6 is done.</code> Some items ask y or n: answer honestly.</p>

<div class="mh-done__actions"></div>

<p class="mh-keep"><strong>Keep for later:</strong> the deck, the RCA and your report link, in your shift log.</p>

</div>

Finished early? Do the [extras](extra-a-ground-the-agent.md) before [Finish](finish.md): it asks you to remove what they need.

<p><a class="mh-nextcard" href="../finish/"><small>Next</small><b>Finish and switch off</b><span>Turn off the Sev1 plan, the daily check and your GitHub access, then tell us how it went. Do the extras first if you want them.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If you're stuck { #stuck }

??? tip "Hints"
    - Leadership wants outcomes and a decision. Engineering wants exact actions, sources and gaps.
    - Kubernetes changes aren't Azure Activity Log events. Look for **Set Product policy configuration**, and report a gap if it's missing.

??? bug "Something isn't working"
    - Agent mode still says Autonomous: wait for it to show Review. [Guide: Switch agent mode](../help/agent-mode.md){ .mh-guide }
    - A second **[Sev1]** thread appeared: your plan was still On when the load changed. Leave that thread, turn the plan Off, and keep working in your Challenge 5 thread.
    - The agent says it has no evidence: you left your Sev1 thread. Go back to it.
    - The download link fails: reopen the chat, retry once, then ask for a fresh file. [Guide: Download a file from chat](../help/download-file.md){ .mh-guide }

??? note "Optional · GitHub issue and pull request"
    You need no write-back token for the core challenge.

    1. Use your private app copy, not a fork or the lab repository.
    2. Add the GitHub connector with OAuth or a short-lived token for your one repository. For branch changes, add GitHub (MCP) with a token that has write access to that copy.
    3. Select only the tools you need. Ask for an RCA issue and a runbook pull request, then check them in GitHub.

    Review mode doesn't ask before GitHub or MCP writes, so give the token access to this one repository only, and revoke it afterward.

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
