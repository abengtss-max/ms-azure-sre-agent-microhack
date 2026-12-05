---
title: Detect and investigate
description: Find the likely cause of the slow check-in from two signals, without changing anything in Azure.
mh_step: "2"
mh_challenge: 2
mh_story: "Check-in slows in a departure surge. You and Aria investigate, read-only. Queues grow at the check-in desks, and nobody knows why yet. You and Aria find the likely cause and agree on a fix, but change nothing until Challenge 3."
mh_story_image: assets/storyboard/img-challenge-2.webp
mh_story_alt: "Sam and Aria investigate the slow check-in read-only. Speech bubbles: “Is check-in slow because something broke, or just busy?” “Read-only. Let’s correlate latency with CPU and replicas first.”"
mh_goal: Find the likely cause from two signals, without changing production.
mh_mode: Review
mh_access: reads Azure, can change the cluster
mh_tags:
  - { text: Continues in Challenge 3, icon: arrow-right }
mh_card: Find why check-in is slow, changing nothing.
---

<div class="mh-stage mh-stage--start" markdown>

## Start { #start }

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\start-challenge.ps1 2
```

It slows check-in on purpose and doesn't say how: finding the cause is your job. Wait a few minutes until the Operations Center shows the slowdown. Most booking requests succeed but slowly, and a few fail at the gateway, so the error rate can still look close to zero.

</div>

<div class="mh-stage mh-stage--do" markdown>

## Do <span id="prompt"></span> { #steps }

1. Open your Operations Center and note which service tile isn't green. [Guide: Read the Operations Center](../help/operations-center.md){ .mh-guide }
2. Reload your live report and compare booking latency with the baseline in your [shift log](../help/shift-log.md). [Guide: Reload your live report](../help/live-report.md#reload-it){ .mh-guide }
3. Start a new chat and paste the prompt.

    ```text { .mh-prompt title="Prompt · paste into a new chat with the agent" }
    Check-in is very slow. Investigate read-only. Compare duration,
    CPU, replicas, dependencies, load and recent changes, then give the most
    likely cause with supporting evidence. Change nothing.
    ```

4. Ask the agent which two signals best support its answer, and for the smallest fix that would restore check-in:

    ```text { .mh-prompt title="Prompt · paste into the same chat" }
    Which two signals best support your conclusion? For each, give its value, the time window and where you read it. Then propose the smallest fix that would restore check-in. Don't apply it, and change nothing.
    ```

5. Write the likely cause, the two signals and the proposed fix in your shift log, the text file you made from the template. This is your own note: don't send it to the agent, and don't apply the fix.

!!! info "Keep this chat open"
    Challenge 3 continues in it.

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work <span id="check-your-work"></span> { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] your shift log has the likely cause, two signals and a proposed fix
- [ ] you approved nothing, so nothing in Azure changed

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 2
```

<p class="mh-done__expect">The check ends with <code>Pass: Challenge 2 is done.</code> Some items ask y or n: answer honestly.</p>

<div class="mh-done__actions"></div>

<p class="mh-keep"><strong>Keep for later:</strong> the likely cause and your two signals, in your shift log.</p>

</div>

<p><a class="mh-nextcard" href="../03-controlled-recovery/"><small>Next</small><b>Challenge 3 · Controlled recovery</b><span>Fix it, approving each change yourself.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If you're stuck { #stuck }

??? tip "Hints"
    - Compare the change from your baseline, not unrelated time windows.
    - High latency with low CPU points to waiting, not a full load.
    - Compare the live configuration with the manifest in your connected repository.
    - Cross-check the change in the Operations Center and Application Insights. [Guide: Find your links](../help/find-your-links.md){ .mh-guide }
    - Learn more: [Deep investigation](https://learn.microsoft.com/azure/sre-agent/deep-investigation) · [Root cause analysis](https://learn.microsoft.com/azure/sre-agent/root-cause-analysis)

??? bug "Something isn't working"
    - The agent gives vague answers: ask for booking duration, dependency durations, CPU, replicas (copies of a service) and the list of versions (rollout history) over the last 30 minutes.
    - The report still looks healthy: new data can take a few minutes to appear. Reload again.
    - The agent offers to change something: say "Change nothing" and ask for a proposal only.

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
