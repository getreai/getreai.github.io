# ReAI project plan

**ReAI — Reimagine work with Augmented Insight**

ReAI is a personal workspace for organizing projects, tasks, and schedules, with room to add research and AI assistance later.

## Planned website and user journey

The public address is <https://getreai.github.io/>. The landing page is in the [getreai.github.io repository](https://github.com/getreai/getreai.github.io), owned by the `getreai` organization. The app development code is also saved on its `workspace-development` branch; the separate personal repository was deleted.

1. A visitor opens the public landing page and can try the workspace without an account.
2. During this preview phase, projects and tasks stay in the current browser only; they are not synced or account-protected and may be lost if browser data is cleared.
3. Later, users will be able to register or log in to a private synced workspace and reset their password.

Visitors should never have to enter the application's Supabase URL or publishable key themselves. The app must never expose a Supabase secret or service-role key in its public code.

## First release

- [ ] Public landing page with Log in and Create account buttons.
- [ ] Email registration, login, logout, and password reset.
- [ ] Dashboard with today's, upcoming, overdue, and completed tasks.
- [ ] Create, edit, and archive projects; show their progress.
- [ ] Create, edit, complete, and delete tasks; set project, due date, priority, and status.
- [ ] Calendar month view showing tasks by due date.
- [ ] Mobile-friendly layout and useful loading, empty, and error states.
- [ ] Keep each user's projects and tasks private from other users.

## Hosting and data

- **GitHub Pages:** host the public browser-only workspace preview from the organization repository's `main` branch.
- **Supabase:** provide authentication and a PostgreSQL database for projects and tasks.
- **Cost:** start with available free tiers; check their current limits before launch.
- **Domain:** use the GitHub Pages address initially; consider a custom domain later.

## Work completed so far

- [x] Created the free `getreai` GitHub organization, controlled by `ngocloinguyen-vn`.
- [x] Created the public `getreai/getreai.github.io` repository and built its GitHub Pages landing page.
- [x] Prepared a landing page in `landing/`.
- [x] Wrote an initial workspace in `web/` with account forms, project and task creation and editing, completion, deletion, project archiving, task filters, dashboard counts, and a basic month calendar. These flows still need end-to-end testing.
- [x] Added a browser-only workspace preview. Basic storage checks covered creating a project and creating, completing, and deleting a task; a full browser walkthrough is still needed.
- [x] Added project descriptions, preview subtasks, and JSON backup/export and restore. These changes need a full browser walkthrough before release.
- [x] Built a browser-preview research space for project questions, notes, links, references, and journal entries, with task links and backup support. Full browser testing remains.
- [x] Added a browser-preview notes board with colors, pinning, checklists, search, archiving, optional project links, and backup support. Full browser testing remains.
- [x] Wrote a proposed Supabase schema and row-level security rules in `supabase/schema.sql`.
- [x] Created a Supabase project; it is not yet connected to the app.
- [x] Saved development code on the organization's `workspace-development` branch and published the workspace preview, research space, and notes board from `main`.

The code is an initial implementation. The public site includes the browser-only workspace preview, research space, notes board, and backup tools. Supabase has not been connected, the security rules have not been applied or verified against real accounts, and the complete login-to-workspace journey has not been tested. Accounts remain unavailable until Supabase is configured. A full browser walkthrough of the latest features is still needed.

## Remaining implementation steps

1. **Build the workspace first:** Implement and test project and task management, dashboard views, the calendar, responsive layout, and browser-only preview storage.
2. **Preview and refine:** Verify that project and task changes survive a refresh in the same browser, filters and calendar dates work, and empty and error states are understandable.
3. **Add accounts later:** Connect the existing Supabase project, inspect its database, and agree on a local-first or hosted-first workflow. Before changing the hosted project, review and approve the proposed schema and settings changes.
4. **Test account privacy:** Test registration, password reset, logout, and data isolation with two separate accounts before relying on cloud storage.
5. **Publish and verify:** Deploy the chosen release from `main`, test the public website on desktop and mobile, and verify any authentication redirects when accounts are enabled.

## Later possibilities

1. **Dependable workspace:** Add task notes, recurring dates, stronger search, week and month planning, and continue improving backup and restore.
2. **Research space:** Test and refine the browser-only research space, including questions, notes, links, references, journal entries, task connections, and backup/restore. Design cloud storage separately before enabling accounts.
3. **AI assistance:** Summarize selected material, suggest tasks and outlines, and answer questions with links back to sources. Users review proposed changes before they are applied.
4. **Accounts and sync:** Add registration, private per-user data, cross-device sync, and account backup after the Supabase workflow is approved and tested.
5. **Further expansion:** Consider collaboration, reminders, calendar integrations, literature search, citations, and research reports. Define privacy and costs before implementation.
