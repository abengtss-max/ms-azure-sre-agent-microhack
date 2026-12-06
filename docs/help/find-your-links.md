# Find your links

You need these in [Set up](../getting-started/environment.md) and [Challenge 1](../challenges/01-onboard-and-baseline.md).

**Before you start:** the setup script has finished.

1. Copy the Operations Center link from the setup output into your [shift log](shift-log.md).
2. Open the Operations Center. Every service tile should be green and the risk gauge low. [How to read it](operations-center.md)
3. In the [Azure portal](https://portal.azure.com), search for `rg-aetherion` and pin it with the star.

[![The Operations Center with every service tile green](../assets/howto/find-your-links-operations-center-with-every.png){ loading=lazy }](../assets/howto/find-your-links-operations-center-with-every.png)

**It worked if** every service tile is green and Requests / min changes every few seconds.

Your live report comes later: you create it inside the agent in Challenge 1.

??? question "If something looks wrong"
    - Lost the Operations Center link: run `(Get-Content .\scripts\.env.aetherion.json -Raw | ConvertFrom-Json).httpsUrl`.
    - There’s no HTTPS link: setup isn’t finished. Run the setup script again.
