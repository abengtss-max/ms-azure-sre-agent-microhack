---
title: Controlled recovery
description: Fix the booking fault you found, approve the change on the approval card and check that latency recovers.
mh_step: "3"
mh_challenge: 3
mh_story: "Elena wants check-in restored safely. You and Aria fix the Challenge 2 incident. Check-in is still slow, and nothing else has broken. Aria proposes a fix, and because it's in Review mode, nothing changes until you approve it on an approval card."
mh_story_image: assets/storyboard/img-challenge-3.webp
mh_story_alt: "Elena, Sam and Aria in the Global Operations Center. The Booking / Check-in tile and the check-in queue are red; every other service is green. Speech bubbles: “Fix check-in, but do it safely.” “Aria will undo the change that slowed check-in, but only after I approve.” “Good. Then show me that check-in is fast again.”"
mh_goal: Fix the booking fault with your approval, then check the setting and the latency.
mh_mode: Review
mh_access: reads Azure, can change the cluster
mh_tags:
  - { text: You approve the change, icon: user-check }
mh_card: Fix it, approving each change yourself.
---

<div class="mh-stage mh-stage--start" markdown>

## Start { #start }

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\start-challenge.ps1 3
```

It breaks nothing new: it connects your terminal to the cluster, prints a reminder and records when you started. No alert fires and no Sev1 plan runs; you create that plan in Challenge 4. Check-in is still slow from Challenge 2, so continue in your Challenge 2 chat. In Review mode the agent asks for approval before supported Azure changes, such as this fix, and makes them with its own access, not yours.

</div>

<div class="mh-stage mh-stage--do" markdown>

## Do <span id="prompt"></span> { #steps }

1. In your Challenge 2 chat, paste the prompt.

    ```text { .mh-prompt title="Prompt · paste into your Challenge 2 chat" }
    Check-in is still slow. Compare the live booking deployment with the
    repository and propose the smallest safe fix that restores it to what the
    repository declares. Name the permission it needs. Change nothing yet.
    ```

    !!! warning "The approval card appears only when the agent makes the change"
        Not when it proposes a plan.

2. When the plan looks good, tell the agent to apply it:

    ```text { .mh-prompt title="Prompt · paste into the same chat" }
    Apply the booking fix now.
    ```

3. When the approval card appears, check the command and the target. Then select **Approve action**. [Guide: Approve an action](../help/approve-action.md){ .mh-guide }
4. Reload the Operations Center page (F5), then check it shows Booking & Check-in green.
5. Reload your live report and look at the p95 chart under **Time trends**: the line drops right after the fix. The table covers the last 15 to 30 minutes, so it can stay high for a while. Compare booking latency with your baseline. [Guide: Reload your live report](../help/live-report.md#reload-it){ .mh-guide }

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work <span id="check-your-work"></span> { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] the booking setting matches the repository
- [ ] booking latency is under 400 ms, near your baseline (check the p95 chart, not only the table)
- [ ] you approved the change on the card

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 3
```

<p class="mh-done__expect">The check ends with <code>Pass: Challenge 3 is done.</code> Some items ask y or n: answer honestly.</p>

<div class="mh-done__actions"></div>

<p class="mh-keep"><strong>Keep for later:</strong> the approval time, the command and the measured recovery, in your shift log.</p>

</div>

<p><a class="mh-nextcard" href="../04-autonomous-recovery/"><small>Next</small><b>Challenge 4 · Autonomous recovery and Sev1 plan</b><span>Let the agent fix a fault alone, then prepare for the major incident in Challenge 5.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If you're stuck { #stuck }

??? tip "Hints"
    - Restore what changed. Leave the cache and the database alone.
    - A new value is not a restore: the live setting should match what the repository declares.
    - Check the change history with `kubectl rollout history deploy/booking -n aetherion`. A fix can show the bad change’s cause text, so compare revision numbers and times.
    - Learn more: [Approve mitigations](https://learn.microsoft.com/azure/sre-agent/execute-mitigations)

??? bug "Something isn't working"
    - You lost the Challenge 2 chat: use **Search chats and pages** and open your original investigation.
    - No approval card: ask the agent to apply the plan.
    - Access denied: read the error and ask your facilitator. Keep access narrow.
    - Latency still looks high: the table's 15 to 30 minute window includes the fault. Look at the p95 chart under **Time trends**, or check a window that starts after the fix.
    - The agent ends with a question such as "What incident or alert ID should I attach this to?": you don't need to answer.

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
