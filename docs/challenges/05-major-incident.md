---
title: Final major incident
description: Check what your Sev1 plan already did, then lead the recovery of Flight Ops, Crew Scheduling, Booking & Check-in and the API front door.
mh_step: "5"
mh_challenge: 5
mh_story: "Peak departures are close when evening changes break flight operations, crew scheduling, check-in and the API front door at once. Your Sev1 alert fires, and your plan from Challenge 4 wakes Aria, who starts fixing on its own. When Aria has finished its first pass, you, Elena and Marco read its report and lead the rest of the recovery together."
mh_story_image: assets/storyboard/img-challenge-7.webp
mh_story_alt: "Sam, Elena and Marco, the crew duty manager, lead the major-incident recovery with Aria before peak departure. On the wall screen, Flight Ops, API Front Door, Booking / Check-in and Crew are red; every other service is green. Speech bubbles: “Fix what affects passengers most first.” “Get us flying before peak departure.” “I can’t release flights until crew scheduling works!”"
mh_goal: See what the agent fixed on its own, then lead the rest of the recovery.
mh_mode: Autonomous
mh_mode_note: (your Sev1 plan)
mh_access: what your plan and limits allow
mh_tags: []
mh_card: See what the agent fixed on its own, then lead the rest of the recovery.
---

<div class="mh-stage mh-stage--start" markdown>

## Start { #start }

Before you start, [check](04-autonomous-recovery.md#part-b-prepare-the-sev1-plan) your Sev1 plan is the only one and is On.

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\start-challenge.ps1 5
```

What happens after you run it:

1. If your Challenge 4 alert is still open, the script waits. It checks every 30 seconds, for up to 12 minutes, and prints "still firing...". An open alert can't fire again, and only a new alert starts your Sev1 plan. If the script stops after 12 minutes, wait a few minutes and run it again.
2. It breaks four services at once (Flight Ops, Crew Scheduling, Booking and API Management) and raises the passenger load. The command prints Step 1 of 5 to Step 5 of 5. It can be quiet for up to 2 minutes between steps. That is normal.
3. Within a couple of minutes your alert fires: Incidents shows a new row. Select **Refresh** if you don't see it yet.
4. Your Sev1 plan starts the agent in Autonomous mode. It starts fixing before you open the thread.

</div>

<div class="mh-stage mh-stage--do" markdown>

## Do <span id="prompt"></span> { #steps }

1. Open **Incidents**, select **Refresh**, then select your alert and **Full page**. Pick the row from today, with Severity **Sev1**. After **Full page**, the thread title starts with `[Sev1]`. Work in this thread.
2. Wait until the agent has finished its first pass. This takes 10 to 20 minutes. It is done when the message box says "Ask a question…" again and the square stop button is gone. On **Incidents**, select **Refresh**: the agent status shows Completed.
3. While you wait, read what the agent does and note each action in your shift log. Don't type in the thread yet: a message sent while it works changes what it's doing.
4. Paste the prompt. The agent lists each change it made and how to roll it back. Compare the list with the change history: which fix has no exact rollback, and why is it still safe? [Guide: Look at the evidence yourself](../help/verify-yourself.md){ .mh-guide }

    ```text { .mh-prompt .mh-prompt--long title="Prompt · paste into the Sev1 thread" }
    You picked this incident up before I did. My limits: make only reversible
    changes inside rg-aetherion, never delete a data resource, and tell me how
    to roll back each change. List each change you made before I joined, how to
    roll it back and the evidence that it worked. What is still broken, what
    should we fix first, and which earlier evidence or runbooks apply?
    ```

5. Ask what is still broken with the follow-up prompt. Completed means the agent's first pass is done; now you lead the rest.

    ```text { .mh-prompt title="Follow-up prompt · paste into the same thread" }
    What is still broken, in order of passenger impact? For each, give the
    evidence and the smallest reversible fix. An image change must name the exact
    image and wait for my approval.
    ```

6. The agent may have already put the image back on its own, and say "No image change is proposed or approved". Then skip this step. If it still wants to change an image, tell it which one to approve. Replace the part in angle brackets with the exact image the agent named:

    ```text { .mh-prompt title="Prompt · paste into the same thread" }
    I approve this image change: <exact image name from the agent's answer>. Change nothing else.
    ```

7. In your terminal, compare the direct and API Management calls:

    ```powershell
    $st = Get-Content .\scripts\.env.aetherion.json -Raw | ConvertFrom-Json
    (Invoke-WebRequest "http://$($st.gatewayIp)/api/status" `
        -SkipHttpErrorCheck).StatusCode
    (Invoke-WebRequest "$($st.apimGatewayUrl)/aetherion/api/status" `
        -Headers @{ 'Ocp-Apim-Subscription-Key' = $st.apimSubscriptionKey } `
        -SkipHttpErrorCheck).StatusCode
    ```

    !!! warning "Green doesn't mean the API works"
        The Operations Center skips API Management.

8. Reload the Operations Center page (F5) first: an open tab can show old values. Then check the tiles and reload your live report. Failures can appear under another service, such as Gateway. Write UTC time and values in your shift log. [Guide: Reload your live report](../help/live-report.md#reload-it){ .mh-guide }

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work <span id="check-your-work"></span> { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] every service answers (it can still be slow at peak)
- [ ] the services run their normal versions and capacity
- [ ] Crew Scheduling answers in under 800 ms
- [ ] the API returns 200 through API Management
- [ ] your Sev1 alert fired during this challenge

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 5
```

<p class="mh-done__expect">The check ends with <code>Pass: Challenge 5 is done.</code></p>

<div class="mh-done__actions"></div>

<p class="mh-keep"><strong>Keep for later:</strong> the thread link, the agent's list of changes, the service evidence and the recovery time, in your shift log.</p>

</div>

<p><a class="mh-nextcard" href="../06-leadership-briefing/"><small>Next</small><b>Challenge 6 · Leadership briefing</b><span>Brief the airline's leaders on what happened.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If you're stuck { #stuck }

??? tip "Hints"
    - Restore the layer that changed, not a workaround.
    - Fixing the API front door can reveal hidden problems.

??? bug "Something isn't working"
    - In progress means the agent is still working. If nothing new appears for 10 minutes, ask it for its current step.
    - Card titles can sound like changes (for example "Starting Azure resource"). Judge a card by the command line on it.
    - The agent ends with a question such as "What incident or alert ID should I attach this to?": you don't need to answer.
    - Alerts can't take comments, so record progress in the thread. The agent only acknowledges the alert.
    - Resolved can appear before every service is back. Confirm each one directly and through API Management.
    - No thread: check your plan settings and that the alert fired, then ask your facilitator.
    - Direct call returns 200 but the API Management call fails: look at the API front door.

??? note "Incident timeline (fictional scenario)"
    | Time | Event |
    |---|---|
    | 18:07 | Evening changes go out |
    | 18:12 | Check-in slows |
    | 18:14 | Crew times out |
    | 18:17 | Flight Ops dark |
    | 18:21 | API front door fails |
    | 18:23 | Sev1 triggers the agent |
    | 18:25 | You take incident command |

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
