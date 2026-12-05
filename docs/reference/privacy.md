# Privacy

This site is static documentation on GitHub Pages. There’s no account, no server-side profile, no advertising and no third-party analytics.

It keeps your challenge progress in your own browser (`localStorage`), not in cookies. The site's theme also keeps your light or dark setting there.

## What is stored

| Name | Category | Purpose | Kept until |
|---|---|---|---|
| `msmicrohack:consent:v1` | Strictly necessary | Remembers your storage choice | You clear it, or the notice changes |
| `msmicrohack:progress:v1` | Functional | Remembers which challenges you marked complete | You clear it |
| `msmicrohack:checks:v1` | Functional | Remembers which "You're done when" items you ticked | You clear it |
| `__palette` | Set by the theme | Remembers light or dark mode. The theme saves it on every page load, before you choose, and your choice doesn't change that | You clear it |

Search runs in your browser and keeps no history.

## Your choice

Choose **Reject non-essential** and the functional entries (progress and ticks) are removed or never saved. Everything still works; your progress is kept in this tab until you reload or close it. The light or dark setting is not one of them: the theme keeps it either way.

<button class="aet-progress-reset" type="button">Reset progress</button>

## Removing the data yourself

Clear site data for this site in your browser. Private windows discard it when closed.

## Feedback form

The form on the Finish page stores and sends nothing itself. It opens GitHub with your answers filled in, and nothing is posted until you submit the issue. Issues in the public repository are visible to everyone.

## Your Azure environment

Everything you deploy lives in your own Azure subscription, under your organization’s agreements with Microsoft. Your facilitator removes it after the session.
