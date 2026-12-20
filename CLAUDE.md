> **Part of Running It All.** The master record for this product lives in the HQ repo:
> https://github.com/scparkins-png/running-it-all
> - Registry entry: `portfolio.yaml` → repos → `app-walkthroughs` (tooling, no product of its own)
>
> **When you change this product's stage, live URL, hosting, revenue model or repo setup,
> update `portfolio.yaml` in running-it-all too** (or tell Stuart it needs updating).
> This file covers how the app works; the HQ covers what it is and where it stands.
>
> **Marketing (posts, profile changes, campaigns) never goes out from this chat:** add a file to
> `approvals/inbox/` in running-it-all for the Marketing agent in HQ (see `approvals/README.md`).
> Guide and page titles, descriptions and wording go to HQ Approvals the same way.
>
> **Content rules (guides, topic pages, help, posts, images, handouts), set in HQ:**
> - `standards/helpful-content.md`: Helpful first (useful without clicking, easy to follow, soft sell last);
>   every link opened and checked before it goes anywhere; looks and sounds human (no AI images or AI phrasing).
> - `lanes/handouts.md`: one A4 handout per guide, its PDF linked from the guide page ("Print this page (PDF)",
>   no gate) and kept in step with it; the product's three-step journey strip with this sheet's step filled.
> - Tips ("From our checks") come only from Stuart (`content/tips.yaml` or an approved "Tip needed" item in HQ).
>   Never write one, never leave a placeholder, never wait for one: no tip means no tip box.

# Working in this repo (app walkthroughs)

One shared tool that records the YouTube walkthrough, Short, captions and screenshots for each app. App code stays in each app's own repo; this repo holds only the tool and per-app settings in `apps/`. Read README.md first.

- UK English everywhere. Discuss and plan with Stuart before changing the tool or a script.
- Always made-up demo data with the "Demo data" badge, phone-size view, Kokoro British AI voice, branded intro and outro cards.
- Outro wording should point to the app's site and, where the app has one, its club and support page.
- Club walkthroughs (club.do30daychallenge.com, club.pocketkarate.com) are recorded the same way, with settings in `apps/` like an app.
- Nothing in `output/`, `.work/` or `apps-code/` is committed.
- When a new app is added, add it to the table in README.md.
- Other repos are listed in the repo index in Stuart's Claude memory.
