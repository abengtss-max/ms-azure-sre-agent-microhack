# Set up the Sev1 response plan

[← Challenge 4 · Part B](../challenges/04-autonomous-recovery.md#part-b-prepare-the-sev1-plan). The settings are in the table there.

**Before you start:** your alert name is `aetherion-major-incident`. Setup printed it as **Alert name**, and it is in your [shift log](shift-log.md). It is not the plan name.

1. Go to [sre.azure.com](https://sre.azure.com/) and open your agent. Then open **Incidents** → **Connect an incident platform**. Select **Azure Monitor**, not PagerDuty, then **Save**.
2. Wait for **Azure Monitor is connected**.
3. In **Triggers & response plans**, delete the default quickstart plan if there is one.
4. Select **Create a response plan** and enter the settings from the table.
5. Under **Severity**, choose only **Sev1**, not **All severity**.
6. Under **Title contains**, type your alert name, `aetherion-major-incident`. Leave **Title does not contain** empty.
7. Under **Alert reinvestigation cooldown**, untick **Enable**.
8. Select **Next**, then **Create**. Check the plan shows **On**.

[![The response plan form with Sev1 and your alert name](../assets/howto/sev1-plan-response-plan-form-with.png){ loading=lazy }](../assets/howto/sev1-plan-response-plan-form-with.png)

**It worked if** exactly one plan exists, it’s On and every setting matches the table.

## Turn the plan Off { #turn-it-off }

You do this in Challenge 6, before the command. At the end of the lab, check it is still Off.

1. Go to [sre.azure.com](https://sre.azure.com/) and open your agent. Then open **Incidents** → **Triggers & response plans**.
2. Select your Sev1 plan, then set **Status** to **Off**.
3. Select **Refresh**. Check the plan shows Off.

??? question "If something looks wrong"
    - The wizard closed: check the plan list before trying again, so you don’t create a second plan. After you select Create, select Refresh above the list. You should see one plan, On.
    - Your first click on Create did nothing: select Refresh first. Then click again only if there is still no plan.
    - Lost your alert name: run `(Get-Content .\scripts\.env.aetherion.json -Raw | ConvertFrom-Json).incidentAlertName`.
    - The Incidents preview shows an alert from today, a few minutes after Challenge 4 started: that is yours. The baggage fault fires it. This is expected, so continue. Tell your facilitator only if you see alerts from other days.
    - An orange agent usage reminder (AAU) appears when you untick the cooldown. That is expected in this lab.
    - Right after you connect Azure Monitor, the page can say you do not have permission to view incidents. It goes away after about 8 minutes. Wait, then select **Refresh**.
    - PagerDuty is preselected and asks for an access key: choose Azure Monitor instead.
    - Saving can take about 90 seconds. If the empty-state button isn’t visible, scroll down.
