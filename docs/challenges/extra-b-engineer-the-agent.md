---
title: Engineer the agent
description: Optional extra. Build a read-only AKS specialist subagent with only the tools it needs, then encode the crew recovery as a skill.
mh_step: B
mh_challenge: B
mh_eyebrow_note: No fault, build time
mh_story: "The platform is stable. You and Aria have repeated the same Kubernetes triage and crew recovery: make both reusable. Nothing is broken. You build a subagent, a helper agent that only checks the cluster, with read-only tools. Then you save the crew fix as a skill."
mh_story_image: assets/storyboard/img-challenge-5.webp
mh_story_alt: "Sam and Aria build a specialist subagent and a reusable skill. Speech bubbles: “We keep doing the same triage: let’s make it reusable.” “I’ll build a read-only AKS triage subagent and a crew recovery skill.”"
mh_goal: Build an AKS specialist subagent with only the tools it needs, then encode the crew recovery as a skill.
mh_mode: Review
mh_access: unchanged, nothing to fix
mh_tags:
  - { text: No fault added, icon: circle-check }
mh_card: Build a specialist subagent and a skill.
---

<div class="mh-stage mh-stage--start" markdown>

## Start { #start }

Check your Sev1 plan is still Off. You turned it Off in Challenge 6.

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\start-challenge.ps1 B
```

It adds no fault and ends the extra crew traffic from Extra A, so the load is back to normal. The Operations Center stays green.

</div>

<div class="mh-stage mh-stage--do" markdown>

## Do <span id="prompt"></span> { #steps }

Do this before [Finish](finish.md): this extra needs the lab files, and Finish has you stop or delete your Codespace if you used one.

1. In your lab clone, open `agents/aks-triage.agent.yaml` and copy its `tools:` list. The agent can't see your lab clone, so the prompt carries the list: replace the part in angle brackets with it.

    ```text { .mh-prompt title="Prompt · paste into a new chat with the agent" }
    These are the tools I'll give my aks-triage subagent: <paste the tools list from agents/aks-triage.agent.yaml>. Why would an AKS triage specialist need exactly these tools, and what would be risky to add?
    ```

    Also read `skills/crew-query-path-recovery/SKILL.md`: you create it as a skill in step 5.

2. Create the `aks-triage` subagent from the **YAML** tab, not the Form. [Guide: Create a subagent](../help/subagent.md){ .mh-guide }
3. Check it has the kubectl read tool, not the write tool. The canvas shows only three tools: select the `aks-triage` box and scroll to **Tools** in the panel on the right. You count eight.

    !!! warning "Call the subagent with /agent"
        "Act as my AKS specialist" only plays a persona.

4. Type `/agent`, select `aks-triage`, then paste the prompt. Check the answer names `aks-triage`.

    ```text { .mh-prompt title="Prompt · paste after selecting aks-triage" }
    Triage pod status, events, rollout history and dependency health for the
    aetherion namespace, and return a scoped health assessment with likely
    causes and evidence. Tell me which agent produced the answer.
    ```

5. Create the skill `crew-query-path-recovery` from the whole `SKILL.md` file. [Guide: Create a skill](../help/skill.md){ .mh-guide }
6. Check the skill loads. Paste the prompt:

    ```text { .mh-prompt title="Prompt · paste into a new chat" }
    Use the crew-query-path-recovery skill. Tell me which skill you loaded, what it says to check before acting, and its limits. Don't run any commands or change anything.
    ```

7. Decide which agent owns the skill, and write why in your shift log. You don't need to change any setting.

</div>

<div class="mh-stage mh-stage--check" markdown>

## Check your work <span id="check-your-work"></span> { #check }

<div class="mh-done" markdown>

### You're done when

- [ ] `aks-triage` has a deliberate tool set, with the kubectl read tool present and the write tool absent
- [ ] you called it with `/agent` and its triage is useful
- [ ] the skill captures the recovery with its limits and loads
- [ ] you can say which agent owns the skill, and why

```powershell title="Then run the check · PowerShell 7"
.\scripts\check-challenge.ps1 B
```

<p class="mh-done__expect">The check ends with <code>Pass: Extra B is done.</code> Some items ask y or n: answer honestly.</p>

<p class="mh-keep"><strong>Keep for later:</strong> your tool list and who owns the skill, in your shift log.</p>

</div>

<p><a class="mh-nextcard" href="../finish/"><small>Next</small><b>Finish and switch off</b><span>Turn off the Sev1 plan, the daily check and your GitHub access, then tell us how it went.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If you're stuck { #stuck }

??? tip "Hints"
    - Why these eight tools: read-only kubectl and Azure CLI, metrics, logs and activity log queries, workspace search, and incident knowledge and memory. The write tool is left out on purpose.
    - Decide the specialist's job in one sentence first. Tools are enforced. Instructions are only advice.
    - Encode why not in the skill: "Crew is slow, add replicas" would do harm here.
    - A skill belongs to the agent that has the job and the tools to run it. Name the skill when you want it used.
    - The subagent's mode is Autonomous in the YAML, but it only has read tools, so it can't change anything.

??? bug "Something isn't working"
    - The YAML tab shows a red "This field is required" before you type: that is normal. It goes away when the YAML is in.
    - The form says the agent inherits all global tools: selecting tools replaces the inherited set, so list all eight.
    - Some tools are missing from the Form: four come from the built-in MCP server. Use the **YAML** tab.
    - The agent adopts a persona instead of delegating: call the subagent with `/agent`.
    - The skill isn't used: name it in your request.

<p class="mh-muted" style="font-size:.7rem;margin-top:.8rem">Still stuck? See <a href="../../reference/troubleshooting/">Troubleshooting</a> or ask your facilitator.</p>

</div>
