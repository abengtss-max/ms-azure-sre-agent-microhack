# Create and reload your live report

You create the report in [Challenge 1 · Part B](../challenges/01-onboard-and-baseline.md#part-b-baseline-and-live-report) and reload it in every challenge after that.

**Before you start:** your agent is connected to your app repository copy, `aetherion-law` and `rg-aetherion`.

## Create it

1. Go to [sre.azure.com](https://sre.azure.com/), open your agent, then select **Live reports** → **New report**. A report chat opens.
2. Paste the [report prompt from Challenge 1](../challenges/01-onboard-and-baseline.md#part-b-baseline-and-live-report) and select **Send**.
3. The save card names a connector tool. Check it only reads data: it can query the whole `aetherion-law` workspace. Decline any change.
4. When it asks to save the report, check the name is **Aetherion Operations Baseline**. Then select **Allow once**.
5. Wait until the report appears in the **Live reports** gallery.

[![The Live reports gallery with the New report button](../assets/howto/live-report-live-reports-gallery-with.png){ loading=lazy }](../assets/howto/live-report-live-reports-gallery-with.png)

## Reload it

1. Go to [sre.azure.com](https://sre.azure.com/) and open your agent.
2. In the left menu, select **Live reports**.
3. Select the **Aetherion Operations Baseline** card.
4. Select **Reload** and wait until the panels refresh.
5. Check the time window and when the data was retrieved.
6. Compare the values you need with the baseline in your [shift log](shift-log.md). For Challenge 1, compare two values with [Application Insights](verify-yourself.md#a-value-in-application-insights) for the same time window.

**It worked if** the panels show recent data and the two values are close. New data can shift counts a little.

Reload always shows current data. Saved report versions keep the layout, not old values, so compare against the baseline in your [shift log](shift-log.md).

??? question "If something looks wrong"
    - Panels are empty or stale: check the subscription, resource group and time window, then select **Reload**.
    - A chart looks fresh but a table shows older values: check the **Latest request** column, then reload again.
    - Failures show as 0.000%: select **Edit in chat** and ask to show small rates as <0.001%.
    - You want to change the report: select **Edit in chat** and describe the change.

Creating or editing a report uses agent units (AAUs). A data-only reload doesn’t, though the data queries can still cost a little. [Learn more](https://learn.microsoft.com/en-us/azure/sre-agent/live-reports)
