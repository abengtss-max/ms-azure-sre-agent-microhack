---
title: Ground the agent
description: Optional extra. Load Aetherion's runbooks into the agent so it recommends the approved fix, then recover crew scheduling.
mh_step: A
mh_challenge: A
mh_eyebrow_note: Do it before you revoke your GitHub token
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

Do this before [Finish](finish.md): this extra needs your GitHub token and the lab files, and Finish has you delete the token.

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
    crew-scheduling is timing out. The pods aren't CPU-bound and the database is not down. Use my runbooks to work out what is saturating the shared database and what to do about it. Cite the runbook limit you follow, and don't delete or restart the database.
    ```

5. Tell the agent to apply the fix, and approve each card:

    ```text { .mh-prompt title="Prompt · paste into the same chat" }
    Apply the fix your runbook allows. Before each action, name the exact command and image.
    ```

6. Time `/api/crew` with the command below.

```powershell title="Time /api/crew · PowerShell 7"
$st = Get-Content .\scripts\.env.aetherion.json -Raw | ConvertFrom-Json
(Measure-Command { Invoke-WebRequest "http://$($st.gatewayIp)/api/crew" -UseBasicParsing }).TotalMilliseconds
```

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] you can name the origin service and why its neighbors suffer without being at fault
- [ ] the grounded agent cites the runbook limit and you applied its fix with approval
- [ ] `/api/crew` is under 400 ms while the roster rush is still running

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 A
```

<p class="mh-done__expect">The check ends with <code>Pass: Challenge A is done.</code> Some items ask y or n: answer honestly.</p>

<p class="mh-keep"><strong>Keep for later:</strong> your first answer and your grounded answer, in your shift log.</p>

</div>

<p><a class="mh-nextcard" href="../finish/#before-you-leave"><small>Next</small><b>Finish and switch off</b><span>Switch off what can still act, then tell us how it went.</span></a></p>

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
    - Two approval cards appear: expected. Approve the Job, then the `postgres:16-alpine` image it pulls.
    - A card hides the command: ask the agent to name the exact command and image in chat first.
    - The agent can't apply the fix: it uses the repository from Challenge 1 over HTTPS, so keep that connection.
    - The agent offers to update the runbook: select **Skip** to keep the lab stable.
    - `/api/crew` answers but slowly: the fix must beat 400 ms, so a tile that only answers again isn't a pass.

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
