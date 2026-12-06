---
title: Finish and switch off
mh_step: finish
mh_card: Turn off the Sev1 plan, the daily check and your GitHub access. Then give feedback.
mh_phead:
  eyebrow: Last step
  title: Finish and switch off
  lead: You onboarded a read-only agent, fixed an incident with approval, let the agent recover on its own, took command of a major incident the agent was already fixing, and briefed leadership.
  lead_when_complete: true
  summary: true
  chips:
    - { text: Marked complete in this browser, icon: circle-check, kind: done, summary_text: true }
    - { text: "Extras: optional", icon: sparkles, kind: optional, extras_text: true }
---

<div class="mh-switchoff" markdown>

## Before you leave: switch the agent off { #before-you-leave }

Do this now, even if you plan to come back. Doing the optional extras? Do them first: they need your GitHub access and the lab files.

- [ ] **Sev1 response plan off:** in your agent, open **Incidents** → **Triggers & response plans**, open `aetherion-major-incident-sev1` and set **Status** to **Off**. [Guide: Turn the Sev1 plan Off](../help/sev1-plan.md#turn-it-off){ .mh-guide }
- [ ] **Daily health check off:** open **Automation** → **Scheduled tasks** and set your task to **Off**.
- [ ] **Agent mode is Review:** [Guide: Switch agent mode](../help/agent-mode.md){ .mh-guide } and wait until **General** shows **Review**.
- [ ] **GitHub access removed:** if you signed in with GitHub, open your [GitHub applications settings](https://github.com/settings/applications), select **Authorized OAuth Apps** → **SREAgent-OAuth** → **Revoke**. If you used a token, open **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens**, select your token, then **Delete**.
- [ ] **Your app copy on GitHub deleted**, if you no longer need it.
- [ ] **Codespace stopped or deleted**, if you used one: [your Codespaces page](https://github.com/codespaces).

<p class="mh-muted" style="font-size:.66rem;margin:.7rem 0 0">Your facilitator removes your environment after the session. Working alone? When you're done, delete the resource groups <code>rg-aetherion</code> and <code>rg-aetherion-loadgen</code> in the Azure portal. This also removes your agent.</p>

</div>

## What you can now do { #skills }

<div class="mh-skills">
<div class="mh-skill"><span class="mh-iconbox mh-iconbox--ok"><span class="mh-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg></span></span><b>Investigate read-only</b><span>Find the cause, with evidence, before touching production.</span></div>
<div class="mh-skill"><span class="mh-iconbox mh-iconbox--ok"><span class="mh-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/></svg></span></span><b>Use a live report</b><span>Create it once and reload it in every incident.</span></div>
<div class="mh-skill"><span class="mh-iconbox mh-iconbox--ok"><span class="mh-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span></span><b>Recover safely</b><span>With your approval, or within limits you set.</span></div>
<div class="mh-skill"><span class="mh-iconbox mh-iconbox--ok"><span class="mh-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/></svg></span></span><b>Add runbooks and extend</b><span>Runbooks, subagents and skills, in the extras.</span></div>
<div class="mh-skill"><span class="mh-iconbox mh-iconbox--ok"><span class="mh-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></svg></span></span><b>Finish the follow-up</b><span>An RCA handover and a leadership briefing.</span></div>
</div>

## What changed in your platform { #changed }

Every incident today was an ordinary change made badly.

| Incident | What changed | How it was undone |
|---|---|---|
| Check-in slowdown | A “cache migration” pointed `booking` at a cache that never answers, so every read waited for a timeout | Restore the repository setting |
| Flight Ops dark | A release pinned `flight-ops` to an image tag that was never published | Set the published image (rollout undo can restore the bad tag) |
| Crew scheduling | The index behind the crew duty lookup went missing, so every request scanned the whole roster | Rebuild the index (your Sev1 plan may already have done it) |
| Baggage errors | A canary revision served the wrong API behind the same Service | Repair or remove the canary |
| Check-in at peak | A cost cut lowered the CPU limit for `booking` and pinned its replica count | Restore the limit and autoscaling |
| API front door | A backend override was published to the API Management product policy | Restore the default policy |

## Tell us how it went { #feedback-h }

Your answers open as a GitHub issue that you review before sending. Don’t include tokens, keys or subscription IDs: the issue is public.

<div class="mh-card" id="feedback">
<form class="aet-feedback" data-repo="abengtss-max/ms-azure-sre-agent-microhack">
<label>Overall, how was it?
<select name="rating"><option value="">Choose</option><option>5 - Great</option><option>4 - Good</option><option>3 - OK</option><option>2 - Hard</option><option>1 - Poor</option></select></label>
<label>Which part slowed you down most?
<select name="slow"><option value="">Choose</option><option>Set up</option><option>Challenge 1</option><option>Challenge 2</option><option>Challenge 3</option><option>Challenge 4</option><option>Challenge 5</option><option>Challenge 6</option><option>An extra</option><option>Nothing</option></select></label>
<label>Which step or page confused you?
<input type="text" name="confusing" maxlength="200" placeholder="For example: Challenge 4, step 3"></label>
<label>How many minutes did you take in total?
<input type="number" name="minutes" min="0" max="900" placeholder="For example: 210"></label>
<label>What is the one thing to change?
<textarea name="change" rows="3" maxlength="800"></textarea></label>
<button type="submit" class="md-button md-button--primary">Review on GitHub</button>
</form>
</div>

## Where to go next { #next }

<div class="mh-linkcards" markdown>

[Azure SRE Agent documentation](https://learn.microsoft.com/en-us/azure/sre-agent/overview)
[Permissions and agent modes](https://learn.microsoft.com/en-us/azure/sre-agent/permissions)
[See all feedback and known issues](https://github.com/abengtss-max/ms-azure-sre-agent-microhack/issues)

</div>

<button class="aet-progress-reset" type="button">Reset progress</button>
