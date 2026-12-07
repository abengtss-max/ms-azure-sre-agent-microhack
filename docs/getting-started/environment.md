---
title: Set up
mh_step: setup
mh_phead:
  eyebrow: Get ready · 1 of 3
  title: Set up your environment
  lead: Your facilitator gives you your own Azure subscription. You run one script that builds everything in it.
  chips:
    - { text: Script runs about 15 to 20 min, icon: clock }
    - { text: You need Owner on your subscription, icon: key }
---

<div class="mh-stage mh-stage--do mh-stage--num" data-n="1" markdown>

## Choose where you work { #where }

=== "Windows (Recommended)<small>Install with winget</small>"

    1. Open Windows PowerShell: select **Start**, type `PowerShell`, and open **Windows PowerShell**. You only need it to install PowerShell 7.
    2. Check that winget works:

        ```powershell title="Windows PowerShell"
        winget --version
        ```

        It prints a version number. If it doesn't, install **App Installer** from Microsoft Store, or ask your facilitator.

    3. Install the four tools. Paste one line at a time and wait for each to finish. If Windows asks to allow changes, select **Yes**. The two options at the end accept winget's terms, so it doesn't stop to ask.

        ```powershell title="Windows PowerShell"
        winget install --id Microsoft.PowerShell --exact --accept-source-agreements --accept-package-agreements
        winget install --id Microsoft.AzureCLI --exact --accept-source-agreements --accept-package-agreements
        winget install --id Helm.Helm --exact --accept-source-agreements --accept-package-agreements
        winget install --id Git.Git --exact --accept-source-agreements --accept-package-agreements
        ```

    4. Close every PowerShell and terminal window, so Windows finds the new tools.
    5. Open PowerShell 7: select **Start**, type `PowerShell 7`, and open **PowerShell 7 (x64)**. Use this window for the rest of the MicroHack.
    6. Check that you're in PowerShell 7:

        ```powershell title="PowerShell 7"
        $PSVersionTable.PSVersion.Major
        ```

        It must print `7`. If it prints `5`, you're in Windows PowerShell: close it and repeat step 5.

    7. Check the tools. Each command prints a version:

        ```powershell title="PowerShell 7"
        az version
        helm version
        git --version
        az bicep upgrade
        az bicep version
        ```

        Bicep is the tool that builds the Azure template. Azure CLI installs it once and never updates it, so an old copy stays old and setup stops with an error that starts with `BCP`. `az bicep upgrade` makes it current. `az bicep version` must print `0.36.177` or newer. Setup also checks this before it creates anything.

    8. Install kubectl, the version that matches the cluster, and keep it on the path for every new window. Without the third and fourth lines, kubectl is missing again in the next window.

        ```powershell title="PowerShell 7"
        az aks install-cli --client-version v1.35.9
        $kubePaths = "$HOME\.azure-kubectl;$HOME\.azure-kubelogin"
        [Environment]::SetEnvironmentVariable('Path', "$kubePaths;" + [Environment]::GetEnvironmentVariable('Path', 'User'), 'User')
        $env:PATH = "$kubePaths;$env:PATH"
        kubectl version --client
        ```

        The last line prints `Client Version: v1.35.9`.

=== "GitHub Codespace<small>Nothing to install</small>"

    1. Sign in to [github.com](https://github.com) with your GitHub account.
    2. Raise the idle timeout, because a Codespace stops when idle: open your [Codespaces settings on GitHub](https://github.com/settings/codespaces). It opens in this tab. Scroll down to **Default idle timeout**, set it to `240` minutes and select **Save**. Then come back to this page.
    3. Open the [lab repository](https://github.com/abengtss-max/ms-azure-sre-agent-microhack). Select **Code** → **Codespaces** → **Create codespace on main**.
    4. Wait for the editor to open in your browser. The first start takes a few minutes. If the editor doesn't open, select the Codespace name under **Code** → **Codespaces**.
    5. If the editor asks whether you trust the folder, select **Trust Folder & Continue**. It can ask twice.
    6. A terminal opens at the bottom. If it doesn't, select ☰ → **Terminal** → **New Terminal**. The prompt starts with `PS`. If it doesn't, type `pwsh` and press Enter.
    7. Check that you're in PowerShell 7:

        ```powershell title="Codespace terminal"
        $PSVersionTable.PSVersion.Major
        ```

        It must print `7`.

    8. Check the tools. Each command prints a version, and `kubectl` prints `Client Version: v1.35.9`:

        ```powershell title="Codespace terminal"
        az version
        helm version
        kubectl version --client
        git --version
        az bicep upgrade
        az bicep version
        ```

        The last line must print `0.36.177` or newer. Bicep is the tool that builds the Azure template, and `az bicep upgrade` makes your copy current.

=== "macOS or Linux<small>Your package manager</small>"

    1. Open a terminal. On macOS, open **Terminal**. On Linux, open your terminal app.
    2. macOS only: check that Homebrew works with `brew --version`. If it prints nothing, install Homebrew from [brew.sh](https://brew.sh) first.
    3. Install the four tools. On macOS, paste one line at a time and wait for each to finish:

        ```bash title="macOS"
        brew install --cask powershell
        brew install azure-cli
        brew install helm
        brew install git
        ```

        On Linux, follow the official pages for your distribution: [PowerShell](https://learn.microsoft.com/powershell/scripting/install/installing-powershell-on-linux), [Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli-linux), [Helm](https://helm.sh/docs/intro/install/) and [Git](https://git-scm.com/downloads/linux).

    4. Start PowerShell 7 and use it for the rest of the MicroHack:

        ```bash title="Terminal"
        pwsh
        ```

    5. Check that you're in PowerShell 7:

        ```powershell title="PowerShell 7"
        $PSVersionTable.PSVersion.Major
        ```

        It must print `7`.

    6. Check the tools. Each command prints a version:

        ```powershell title="PowerShell 7"
        az version
        helm version
        git --version
        az bicep upgrade
        az bicep version
        ```

        Bicep is the tool that builds the Azure template. Azure CLI installs it once and never updates it, so an old copy stays old and setup stops with an error that starts with `BCP`. `az bicep upgrade` makes it current. `az bicep version` must print `0.36.177` or newer. Setup also checks this before it creates anything.

    7. Install kubectl, the version that matches the cluster. Add `sudo` in front if `/usr/local/bin` isn't writable:

        ```powershell title="PowerShell 7"
        az aks install-cli --client-version v1.35.9
        kubectl version --client
        ```

        The last line prints `Client Version: v1.35.9`.

=== "Dev container<small>Docker Desktop</small>"

    1. Install Docker Desktop from [docker.com](https://www.docker.com/products/docker-desktop/), then start it. Wait until it shows that Docker is running.
    2. Install Visual Studio Code from [code.visualstudio.com](https://code.visualstudio.com).
    3. In Visual Studio Code, open **Extensions** (Ctrl+Shift+X), search for **Dev Containers** and select **Install**.
    4. Get the lab. This needs Git on your computer. In a terminal, run:

        ```text title="Terminal"
        cd ~
        git clone https://github.com/abengtss-max/ms-azure-sre-agent-microhack.git
        ```

    5. In Visual Studio Code, select **File** → **Open Folder** and choose the `ms-azure-sre-agent-microhack` folder.
    6. When Visual Studio Code offers **Reopen in Container**, select it. If it doesn't, press Ctrl+Shift+P and run **Dev Containers: Reopen in Container**.
    7. Wait for the container to build. The first build takes several minutes.
    8. Open a terminal: select **Terminal** → **New Terminal**. It opens in PowerShell 7, already in the lab folder.
    9. Check the tools. Each command prints a version, and `kubectl` prints `Client Version: v1.35.9`:

        ```powershell title="Dev container terminal"
        $PSVersionTable.PSVersion.Major
        az version
        helm version
        kubectl version --client
        git --version
        az bicep upgrade
        az bicep version
        ```

        The first line must print `7`. The last line must print `0.36.177` or newer. Bicep is the tool that builds the Azure template, and `az bicep upgrade` makes your copy current.

</div>

<div class="mh-stage mh-stage--do mh-stage--num" data-n="2" markdown>

## Copy the app repository { #copy }

1. Open the [aetherion-airops-platform](https://github.com/abengtss-max/aetherion-airops-platform) template on GitHub.
2. Select **Use this template** → **Create a new repository** (not Fork).
3. Under **Owner**, choose your own account. Name the copy `aetherion-airops-platform` and select **Private**: the form may default to Public. If the name is taken, add your initials, for example `aetherion-airops-platform-ab`. Write the name in your shift log: you need it in Challenge 1.

Next, get the lab scripts. In a Codespace or the dev container you already have them: skip to Sign in.

On Windows, macOS or Linux, go to your home folder, then clone the lab and open it:

```powershell title="PowerShell 7"
Set-Location $HOME
git clone https://github.com/abengtss-max/ms-azure-sre-agent-microhack.git
Set-Location ms-azure-sre-agent-microhack
```

Every command on this site runs in this folder. In a new window, go back with `Set-Location $HOME\ms-azure-sre-agent-microhack`.

</div>

<div class="mh-stage mh-stage--do mh-stage--num" data-n="3" markdown>

## Sign in { #sign-in }

1. On your own computer, sign in. `az login` opens a browser window: pick the account your facilitator gave you for this subscription.

    ```powershell title="PowerShell 7 · in the lab folder"
    az login
    ```

2. In a Codespace, use this command instead. Open the address it prints and type the code.

    ```powershell title="Codespace terminal · in the lab folder"
    az login --use-device-code
    ```

    On **Approve sign-in on another device**, select the grey **Approve** button, not the blue **This wasn't me** button. The page may say "United States": that is where your Codespace runs.

3. If `az login` lists several subscriptions, press Enter to keep the default.
4. Select your subscription. Replace `<assigned-subscription-id>` with the ID your facilitator gave you, then check that **subscriptionId** in the table matches it:

    ```powershell title="PowerShell 7 · in the lab folder"
    az account set --subscription "<assigned-subscription-id>"
    az account show --query "{subscriptionId:id, name:name}" -o table
    ```

</div>

<div class="mh-stage mh-stage--do mh-stage--num" data-n="4" markdown>

## Run the setup script { #run }

```powershell title="PowerShell 7 · in the lab folder"
.\scripts\provision-environment.ps1 -SubscriptionId "<assigned-subscription-id>"
```

Keep this window open until the script ends: closing it stops the setup. On your own computer, the first run also installs the Azure CLI extensions it needs (under a minute).

!!! info "What to expect"
    - A **Still working** line each minute is normal. While you wait, read [Meet Aetherion](overview.md).
    - A yellow line that says setup is trying again is normal: keep waiting.
    - Success shows **All checks passed** and a **READY** banner. The line **Ready for you to start the MicroHack** is in the timing table under it. A **[PENDING]** request-logs line is fine: [why](../reference/troubleshooting.md#setup).
    - In a Codespace, **could not open automatically** next to the links is normal. Copy the links into your shift log.

```text { .mh-output title="What you'll see (shortened)" }
STEP 1/6  Checking capacity and agent prerequisites
STEP 2/6  Waiting for resource providers
STEP 3/6  Reconciling infrastructure in the same resource group
          Still working: Azure is creating your environment. Waited 4:28 so far;
          this step usually takes 8 to 14 minutes in total.
STEP 4/6  Deploying the application and starting load
STEP 5/6  Enabling HTTPS on the gateway domain
STEP 6/6  Validating the environment
  [PASS] Gateway reachable directly (HTTP 200 on /api/status)
  [PASS] APIM routes to backend (HTTP 200 on /aetherion/api/status)
  [PENDING] Request logs are not queryable yet. You can start; ...
Ready for you to start the MicroHack
```

<div class="mh-grid mh-grid--2" markdown>

??? note "Check first (optional)"
    Add `-PreflightOnly` to the same command. It checks access and capacity without creating anything.

!!! warning "Keep your settings file private"
    `scripts/.env.aetherion.json` holds passwords and keys. Never share it or commit it.

</div>

<div class="mh-card" style="margin-top:1rem" markdown>

### What the script builds in your subscription

| Resource group | What's in it |
|---|---|
| `rg-aetherion` | AKS, PostgreSQL, API Management and monitoring |
| `rg-aetherion-loadgen` | k6 load on Container Instances |
| The cluster's node resource group | Created and managed by Azure |

<p class="mh-muted" style="font-size:.68rem;margin:0">Normally in Sweden Central. They run, and are billed to your subscription, until your facilitator removes them. You create the SRE Agent yourself in Challenge 1.</p>

</div>

</div>

<div class="mh-stage mh-stage--check" markdown>

## You're ready when { #ready }

<div class="mh-done" markdown>

### Before Challenge 1

- [ ] the script shows **All checks passed** and the READY banner (a **[PENDING]** request-logs line is fine)
- [ ] your [shift log](../help/shift-log.md) has the Operations Center link, your resource group and your alert name. [Guide: Find your links](../help/find-your-links.md){ .mh-guide }

</div>

<p><a class="mh-nextcard" href="../overview/"><small>Next</small><b>Meet Aetherion</b><span>The airline, the people and the shift ahead.</span></a></p>

</div>

<div class="mh-stage mh-stage--stuck" markdown>

## If setup fails { #fails }

??? bug "Fix it and run the same command again"
    - Fix the error shown, then run the same command again. It reuses your saved settings.
    - Resource groups exist but your settings file is missing? Reconnect with `.\scripts\attach-environment.ps1`, then run `.\scripts\04-validate.ps1`.
    - More help: [Troubleshooting](../reference/troubleshooting.md) has setup symptoms with fixes.

</div>
