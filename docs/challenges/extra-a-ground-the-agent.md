---
title: Ground the agent
description: Optional extra. Load Aetherion's runbooks into the agent so it recommends the approved fix, then recover crew scheduling.
mh_step: A
mh_challenge: A
mh_eyebrow_note: Do it before you remove GitHub access
mh_story: "Crew scheduling is timing out, so Marco can't confirm which crew may fly. Restarting the database looks like the obvious fix, but it's the wrong call. You ask Aria once without Aetherion's runbooks and once with them, and compare: with the runbooks it should choose the safe fix they allow."
mh_story_image: assets/storyboard/img-challenge-4.webp
mh_story_alt: "Marco, Sam and Aria ground the agent in Aetherion’s runbooks while crew scheduling is degraded. Speech bubbles: “I can’t confirm which crew can fly tonight!” “General advice isn’t enough. Let’s give Aria our runbooks.” “Good. Just don’t restart the database!”"
mh_goal: Ground the agent in the runbooks, then recover crew-scheduling with the fix they allow.
mh_mode: Review
mh_access: you approve every action
mh_tags:
  - { text: Needs GitHub connection, icon: link }
mh_card: Give the agent Aetherion's runbooks.
---

<div class="mh-stage mh-stage--start" markdown>

## Start { #start }

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\start-challenge.ps1 A
```

It makes crew scheduling time out, and the services that share its database slow down with it. Wait a few minutes, then check every tile in the Operations Center before you go on.

</div>

<div class="mh-stage mh-stage--do" markdown>

## Do <span id="prompt"></span> { #steps }

Do this before [Finish](finish.md): this extra needs your GitHub connection and the lab files, and Finish has you remove the GitHub access.

1. Paste the prompt before you load anything. Keep this answer to compare later.

    ```text { .mh-prompt title="Prompt · paste into a new chat, before you add the runbooks" }
    crew-scheduling is timing out. The pods aren't CPU-bound and the database
    is not down. Work out what is saturating the shared database, and tell me
    what you would do about it.
    ```

2. In the same chat, find the service that drives the database load. Paste the prompt:

    ```text { .mh-prompt title="Prompt · paste into the same chat" }
    Compare each service's pod CPU with PostgreSQL CPU over the same time window. Which service is driving the database load?
    ```

3. Add the runbooks from your `knowledge/` folder. In a Codespace, download the folder first. [Guide: Add knowledge files](../help/knowledge-files.md){ .mh-guide }

    !!! warning "Add `runbook-database.md` last, alone"
        Adding all seven together can lose it.

4. Ask again in a new chat, this time with your runbooks. Paste the prompt:

    ```text { .mh-prompt title="Prompt · paste into a new chat" }
    crew-scheduling is timing out. The pods aren't CPU-bound and the database is not down. Use my runbooks to work out what is saturating the shared database and what to do about it. Cite the runbook limit you follow, and say which runbook limit stops you from adding more replicas or connections. Don't delete or restart the database.
    ```

    The agent may ask to run a read-only database check inside a pod (a `kubectl exec` card). If the card hides the command, select **Cancel**, then paste the prompt below. Approve when you can read the command.

    ```text { .mh-prompt title="Prompt · paste into the same chat if a card hides the command" }
    Name the exact command you want to run and why, then ask again.
    ```

5. Tell the agent to apply the fix, and approve each card:

    ```text { .mh-prompt title="Prompt · paste into the same chat" }
    Apply the fix your runbook allows. Create the Job from the manifest in my connected repository over HTTPS (the raw GitHub link), not from a local file. Before each action, name the exact command and image.
    ```

    Expect a question card (choose **Approve index job**), a dry-run card and a Job card. Approve each one when it names `k8s/maintenance/crew-roster-index.yaml`.

6. Reload the Operations Center page (F5). The Crew Scheduling tile must show p95 under 400 ms.

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work <span id="check-your-work"></span> { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] you can name the origin service and why its neighbors suffer without being at fault
- [ ] the grounded agent cites the runbook limit and you applied its fix with approval
- [ ] the Crew Scheduling tile shows p95 under 400 ms while the extra crew traffic is still running

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 A
```

<p class="mh-done__expect">The check ends with <code>Pass: Extra A is done.</code></p>

<p class="mh-keep"><strong>Keep for later:</strong> your first answer and your grounded answer, in your shift log.</p>

</div>

<p><a class="mh-nextcard" href="../extra-b-engineer-the-agent/"><small>Next</small><b>Extra B · Engineer the agent</b><span>Build a subagent and a skill. Or go to Finish.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If you're stuck { #stuck }

??? tip "Hints"
    - Several services are unhappy, but not equally. Ask what they share, then which one uses it hardest: that is the origin.
    - A busy database isn't a broken one. Adding pods or connections only sends more work to the part at its limit.
    - Wait a few minutes before you judge the neighbors. An early glance shows one red service and three healthy ones.
    - Load the runbooks from your lab clone, not the app repository. Learn more: [Connect knowledge](https://learn.microsoft.com/azure/sre-agent/connect-knowledge)

??? bug "Something isn't working"
    - Both answers are identical: the runbooks aren't reaching the agent. Delete `runbook-database.md` and add it again, alone.
    - Two or three approval cards appear: expected. Expect a question card (choose **Approve index job**), a dry-run card and a Job card. Approve each one when it names `k8s/maintenance/crew-roster-index.yaml`.
    - A card hides the command: select **Cancel**, then ask the agent to name the exact command and image in chat.
    - The agent says "The fix was not applied" because it can't read a local file: tell it to use the manifest in your connected repository over HTTPS (the raw GitHub link), as in step 5.
    - The agent ends with a question such as "What incident or alert ID should I attach this to?": you don't need to answer.
    - The agent offers to update the runbook: select **Skip** to keep the lab stable.
    - The Crew Scheduling tile stays red: wait a few minutes, reload the page, and check the Job completed. A tile that only answers again isn't a pass: p95 must be under 400 ms.
    - From a Codespace, one `/api/crew` call can take 600 to 900 ms even when the fix worked, because of the distance to the cluster. Trust the tile and the check, not one timing.

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
