# Connect your agent

[← Challenge 1 · Part A](../challenges/01-onboard-and-baseline.md#part-a-create-and-connect-your-agent). The agent can only see what you connect here.

**Before you start:** your agent is created, and you have the GitHub token from the [token section](#use-a-token) below.

!!! warning "Connect only what the agent needs"
    Your private app repository copy, `aetherion-law` and `rg-aetherion`. Never the lab repository, the whole subscription or a node group.

## Use a token { #use-a-token }

Create this first. The GitHub sign-in asks for all your repositories, and a token covers only one.

- In GitHub, [create a fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) with a short expiry.
- Choose **Only select repositories** and pick your app copy.
- Grant Contents: Read-only. Nothing else.
- Copy the token. You paste it in step 2 below.

Paste it only there, never into chat. Ignore the Generate one shortcut: it asks for a broad token. GitHub may ask you to confirm your identity first.

## Connect your agent { #connect }

1. Go to [sre.azure.com](https://sre.azure.com/) and open your agent. It opens on its setup page. Change Quickstart to **Full setup**.
2. On the **Code** card, select the round **+** button, enter your app copy’s URL and choose Personal access token (PAT). Paste the token, then select **Connect**.
3. Select **Next**, keep only your app copy, then **Save**. Wait for indexing to finish.
4. On the **Logs** card, select **+** → **Log Analytics Workspace**. Name it `aetherion-app-logs` and select `aetherion-law`. If it asks for a resource group, choose `rg-aetherion`.
5. On the **Azure resources** card, select **+** → **Resource group** and tick only `rg-aetherion`.
6. Keep the Reader permission level, then select **Add resource group**.
7. Select **Done and go to agent**, and skip the tour. A Team onboarding chat can start by itself: if it shows Grant permissions cards, select **Cancel**.
8. In **Settings** → **General**, check the agent shows Review and OpenAI.

[![Code, Logs and Azure resources, all connected](../assets/howto/connect-agent-code-logs-and-azure.png){ loading=lazy }](../assets/howto/connect-agent-code-logs-and-azure.png)

**It worked if** all three cards show as connected and the agent can list what’s in `rg-aetherion`.

Used GitHub sign-in instead of a token? GitHub may ask you to confirm your identity. After you authorize, the portal page can be replaced by a page that says "You can now close this tab". Go back to sre.azure.com, open your agent, then Full setup and Code. When you finish the lab, remove the access: [Finish](../challenges/finish.md#before-you-leave).
