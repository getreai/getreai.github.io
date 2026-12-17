# ReAI

**Reimagine work with Augmented Insight.**

ReAI is a work-in-progress workspace for projects, tasks, research, and notes. Try the browser preview at [getreai.github.io](https://getreai.github.io/) and select **Try the workspace**.

The workspace is organized into Dashboard, Projects, Tasks, Research, Notes, Calendar, and Settings tabs. Open a project to keep its context visible while navigating its work.

## What you can do

- Create projects and tasks; use the task board, calendar, dated timeline, milestones, and dependencies.
- Set daily, weekly, or monthly tasks to repeat after completion. The next occurrence is created once when the current task is completed.
- Set in-app reminders, which appear only while the page is open. They are not background or push notifications.
- Keep project research questions, notes, links, journal entries, and a reading list. Look up a DOI via Crossref, review the returned metadata, and export references as BibTeX.
- Keep colored notes and checklists, search and label workspace items, and create tasks from notes.
- Export a JSON backup and restore it later. Restore replaces current preview data, so export a fresh backup first.

## Data and accounts

**Preview data is stored only in the current browser.** It is not synced, account-protected, or a substitute for a backup. Anyone using the same browser profile may be able to access it; clearing browser data can erase it. Export backups regularly.

Registration, login, cloud sync, and AI-generated suggestions are not yet available. The AI section only lets you review a selection of local source names; it does not send data or generate a response. DOI lookup sends the DOI to Crossref when you click the lookup button.

## Run locally

The development files are in the `web/` directory on the [`workspace-development` branch](https://github.com/getreai/getreai.github.io/tree/workspace-development). From that branch, run:

```sh
python3 -m http.server 8765 --directory web
```

Open `http://localhost:8765/`. Python is only used to serve the files; no package installation is needed for the browser-only preview.

Run the current automated checks with Node.js:

```sh
node tests/planning-research.mjs
node tests/task-planning.mjs
node tests/review-regressions.mjs
```

The public `main` branch contains the published static files at its root. Development history, database drafts, and tests are on `workspace-development`. Supabase is not configured; never put a service-role or secret key in the public site.

The preview checks workflow runs on development-branch pushes and pull requests. Publishing is a separate step: the current Pages configuration serves the static files on `main`, so changes on the development branch do not automatically go live. Review and test a release before copying the contents of `web/` to the published branch.

See [REAI_PLAN.md](REAI_PLAN.md) for progress and the roadmap, and [PDF_OPTIONS.md](https://github.com/getreai/getreai.github.io/blob/workspace-development/PDF_OPTIONS.md) for the PDF attachment evaluation.
