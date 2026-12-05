# Approve an action

[← Challenge 3](../challenges/03-controlled-recovery.md) and [Extra A](../challenges/extra-a-ground-the-agent.md). In Review mode, the agent asks before it changes your Azure resources.

1. Go to [sre.azure.com](https://sre.azure.com/) and open your agent, then open the chat that holds the plan. Read the plan.
2. Tell the agent to go ahead. In Challenge 3, paste:

    ```text { .mh-prompt title="Prompt · paste into the same chat" }
    Apply the booking fix now.
    ```

3. When the approval card appears, expand it and check the command and the target.
4. If they match the plan, select **Approve action**. Leave any always-allow option unselected.
5. Wait for **Completed**, then check the result yourself.

[![An approval card showing the command, the target and Approve action](../assets/howto/approve-action-approval-card-showing-the.png){ loading=lazy }](../assets/howto/approve-action-approval-card-showing-the.png)

**It worked if** the card shows **Completed** and the change matches the plan.

The card appears only when the agent tries a change, not when it proposes a plan. Only a user with the **Azure SRE Agent Administrator** role can approve. You have this role because you created the agent.

??? question "If something looks wrong"
    - No card: ask the agent to apply the plan.
    - The card hides the command (it shows a redacted text): select **Cancel**, then ask the agent to name the exact command and why it needs it. Approve when you can read the command.
    - Card titles can sound like changes. Judge a card by the command line on it.
    - Access denied: read the error and ask your facilitator. Keep the agent’s access as it is.
    - Lost your chat: find it with **Search chats and pages**.
