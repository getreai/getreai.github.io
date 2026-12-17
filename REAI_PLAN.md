# ReAI project plan

**ReAI — Reimagine work with Augmented Insight**

ReAI is a personal workspace for organizing projects, tasks, and schedules, with room to add research and AI assistance later.

## Website and user journey

The public address is <https://getreai.github.io/>. The landing page is in the [getreai.github.io repository](https://github.com/getreai/getreai.github.io), owned by the `getreai` organization. The app development code is also saved on its `workspace-development` branch; the separate personal repository was deleted.

1. A visitor opens the public landing page and learns what ReAI offers.
2. They choose **Log in** or **Create account**. They can request a password reset if needed.
3. After signing in, they enter a private workspace with their dashboard, projects, tasks, and calendar.
4. They can sign out and return to the landing page.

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

- **GitHub Pages:** host the public website from the organization repository. Integrate the browser app into that site's deployment after it is ready.
- **Supabase:** provide authentication and a PostgreSQL database for projects and tasks.
- **Cost:** start with available free tiers; check their current limits before launch.
- **Domain:** use the GitHub Pages address initially; consider a custom domain later.

## Work completed so far

- [x] Created the free `getreai` GitHub organization, controlled by `ngocloinguyen-vn`.
- [x] Created the public `getreai/getreai.github.io` repository and built its GitHub Pages landing page.
- [x] Prepared a landing page in `landing/`.
- [x] Wrote an initial workspace in `web/` with account forms, project and task creation and editing, completion, deletion, project archiving, task filters, dashboard counts, and a basic month calendar. These flows still need end-to-end testing.
- [x] Wrote a proposed Supabase schema and row-level security rules in `supabase/schema.sql`.
- [x] Created a Supabase project; it is not yet connected to the app.
- [x] Added a GitHub Pages workflow that deploys `web/` in the personal development repository; the organization site currently publishes its own landing page.

The code is an initial implementation. Supabase has not been connected, the security rules have not been applied or verified against real accounts, and the complete login-to-workspace journey has not been tested. The organization site currently shows a coming-soon landing page; it does not yet provide login. A combined landing and workspace is available as a local preview; accounts remain unavailable until Supabase is configured.

## Remaining implementation steps

1. **Set up Supabase:** Connect the existing project, inspect its database, and agree on a local-first or hosted-first workflow. Before changing the hosted project, review and approve the proposed schema and settings changes. Configure the site URL, authentication redirects, and email delivery. Store only the project's public URL and publishable key in frontend configuration.
2. **Join the pages:** Make the landing page the entry point, add Log in and Create account links, and route authenticated users to the workspace. Remove the per-visitor connection setup screen.
3. **Finish the workspace:** Verify project and task editing, dashboard views, and any missing first-release behavior against the connected database.
4. **Test privacy and functionality:** Test registration, email confirmation, login, password reset, logout, project and task operations, calendar dates, and responsive layouts. Use two separate accounts to verify that neither can read or modify the other's data.
5. **Publish and verify:** Deploy from `main`, open the public URL, and test the full journey on desktop and mobile. Confirm the site works after refresh and that authentication redirects return to the correct address.

## Later possibilities

AI-assisted research, notes and sources, recurring tasks, reminders, collaboration, and calendar integrations are future features. Define their scope, privacy expectations, and potential costs before implementation.
