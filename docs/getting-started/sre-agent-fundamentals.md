---
title: Meet the SRE Agent
mh_step: meet-agent
mh_phead:
  eyebrow: Get ready · 3 of 3 · about 3 min read
  title: Meet Azure SRE Agent
  lead: An AI teammate for running production on Azure. It investigates incidents, explains the likely cause with evidence and fixes them, with your approval or within limits you set.
  chips:
    - { text: You start read-only and give it more freedom step by step, icon: user-check, kind: review }
---

## What it does { #what-it-does }

- Finds what broke and when, from metrics, logs, traces and recent changes.
- Investigates read-only before anyone touches production.
- Proposes a fix for you to approve, or acts on its own within your limits.
- Learns your runbooks and remembers past incidents.
- Builds live reports you can reload during an incident.
- Runs scheduled checks and responds to alerts.

## Two controls you’ll use all day

| Control | Options | What it decides |
|---|---|---|
| Permissions (Azure roles) | Reader | The level you pick; the agent’s real access is wider (see below) |
| Agent mode | Review or Autonomous | Whether it waits for your approval |

You start read-only. You give it more freedom step by step.

## What it can access in this lab

Reader is only the name of the starting level. In this lab the agent can also change things inside the cluster, so judge its freedom by this list, not by the name:

| Where | What the agent can do |
|---|---|
| `rg-aetherion` | Read everything. Monitoring Contributor lets it change alert rules and monitoring settings. It has full rights inside the cluster, so treat it as able to change anything there. |
| Your API Management instance | API Management Service Contributor, from Challenge 4: it can change API policies. |
| Your subscription | Monitoring Contributor, from Challenge 4, so it can acknowledge alerts. |
| Your own rights | None, unless you select **Grant permissions** on a card. Select **Cancel** instead. |

In Review mode the agent asks before supported Azure changes. The real limits are what you approve and the limits you set, not the role names.

[![The agent portal: the left menu used in every challenge, from Operations hub to Settings](../assets/howto/agent-portal-overview.png){ loading=lazy }](../assets/howto/agent-portal-overview.png)

## Your day with the agent

- Onboard it
- Investigate
- Recover with approval
- Recover on its own
- Lead a major incident
- Brief leadership

Optional extras come last: ground it in your runbooks, then build a subagent and a skill.

## Learn more

[Overview](https://learn.microsoft.com/en-us/azure/sre-agent/overview) · [Create and set up](https://learn.microsoft.com/en-us/azure/sre-agent/create-and-set-up) · [Live reports](https://learn.microsoft.com/en-us/azure/sre-agent/live-reports) · [Permissions and agent modes](https://learn.microsoft.com/en-us/azure/sre-agent/permissions) · [Subagents](https://learn.microsoft.com/en-us/azure/sre-agent/sub-agents) · [Pricing and billing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing)

[Start Challenge 1](../challenges/01-onboard-and-baseline.md){ .md-button .md-button--primary }
