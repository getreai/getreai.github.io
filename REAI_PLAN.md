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
- [x] Implemented browser-preview global search, labels on workspace items, and note/checklist-to-task conversion with source references. Storage and backup checks passed; a full browser walkthrough is still needed.
- [x] Implemented a preview task board, project templates, and recoverable trash for whole tasks, notes, research items, and reading-list references. Checklist and subtask item deletions are not recoverable. Browser walkthrough remains.
- [x] Implemented preview DOI lookup with an explicit metadata review, a project reading list, structured citation fields, BibTeX export, and links from references to notes with backlinks. These need browser and compatibility testing.
- [x] Evaluated PDF attachments and annotation options in `PDF_OPTIONS.md`; PDF uploads and annotations are not implemented.
- [x] Implemented preview milestones, same-project task dependencies with cycle checks, a chronological timeline, daily/weekly/monthly repeat-on-completion, and in-app reminders. Reminders only appear while the page is open; they are not background notifications. Automated logic and backup tests pass; browser testing remains.
- [x] Added a local source-selection and request-review screen for future AI assistance. It does not send data or generate AI responses, and applying suggestions is not available.
- [x] Performed an isolated desktop browser walkthrough of project and task creation, note-to-task conversion, global search, and persistence after refresh. Fixed hidden form fields being shown and task creation losing the selected project; both fixes were rechecked in a fresh preview. Other flows and mobile layout remain to be tested.
- [x] Wrote a proposed Supabase schema and row-level security rules in `supabase/schema.sql`.
- [x] Created a Supabase project; it is not yet connected to the app.
- [x] Saved development code on the organization's `workspace-development` branch and published the workspace preview, research space, and notes board from `main`.

The code is an initial implementation. The public release includes the browser-only workspace, research space, notes board, backups, task board, templates, trash, DOI lookup, reading list, citations, timeline, dependencies, recurring tasks, and in-app reminders. Automated checks passed for planning logic, templates, trash restore, citation formatting, linked notes, and backup compatibility; Crossref responded to a connection check. A full browser walkthrough is still needed.

Supabase has not been connected, the security rules have not been applied or verified against real accounts, and the complete login-to-workspace journey has not been tested. Accounts remain unavailable until Supabase is configured.

## Remaining implementation steps

1. **Make the existing preview dependable:** Continue browser testing of project and task management, research, notes, backups, calendar dates, and responsive layouts. Basic project/task creation, note-to-task conversion, search, and refresh persistence were checked locally; backup restore and mobile testing remain.
2. **Verify the next workspace improvements:** Walk through global search, labels, note-to-task conversion, the task board, trash, templates, DOI lookup, reading lists, citations, and note backlinks in the browser, including backup compatibility and mobile layouts.
3. **Add accounts later:** Connect the existing Supabase project, inspect its database, and agree on a local-first or hosted-first workflow. Before changing the hosted project, review and approve the proposed schema and settings changes.
4. **Test account privacy:** Test registration, password reset, logout, and data isolation with two separate accounts before relying on cloud storage.
5. **Publish and verify:** Deploy the chosen release from `main`, test the public website on desktop and mobile, and verify any authentication redirects when accounts are enabled.

## Feature roadmap

### Next: connect the workspace

- [x] Implemented in preview: global search across projects, tasks, notes, and research materials; needs browser testing.
- [x] Implemented in preview: labels on workspace items and label filtering; needs browser testing.
- [x] Implemented in preview: convert a note or checklist item into a task while retaining its source; needs browser testing.
- [x] Implemented in preview: task board with To do, In progress, and Done views; status changes use a menu.
- [x] Implemented in preview: trash for whole tasks, notes, research items, and reading-list references, plus project templates. Full browser testing remains.

### Then: strengthen research

- [x] Implemented in preview: DOI lookup using [Crossref's REST API](https://www.crossref.org/documentation/retrieve-metadata/rest-api/) with review before applying results.
- [x] Implemented in preview: reading list with reading status, priority, and notes.
- [x] Implemented in preview: citation fields, BibTeX export, a linked note per reference, and note backlinks; expand citation formats and linking after testing.
- [x] Evaluated PDF attachments and annotations in `PDF_OPTIONS.md`; implementation remains deferred.

### Later: planning, AI, and accounts

- [x] Implemented in preview: milestones, task dependencies, dated timeline, daily/weekly/monthly recurring tasks, and in-app reminders while open. Full browser testing and reliable background reminders remain.
- [ ] AI suggestions for selected materials, such as summaries, next tasks, and project updates. Local source selection is prepared; choose a provider and secure backend, show supporting sources, and require user review before applying changes.
- [ ] Accounts, private cloud storage, sync, and backup after the Supabase workflow and privacy tests are approved.
- [ ] Consider collaboration, shared projects, calendar integrations, literature search, and research reports. Define scope, privacy, and costs before implementation.

The roadmap is proposed work, not a list of completed features. Reliable reminders and shared access depend on suitable backend infrastructure; browser-only storage should not be the sole copy of important research.
