# ReAI database setup

Create a Supabase project, then run `schema.sql` once in its SQL editor. Configure the deployed application URL and its password-reset redirect in Authentication URL settings. Email confirmation and production email delivery must be configured and tested before launch.

The browser may use the project's publishable (or anon) key with row-level security enabled. Never put a service-role or secret key in frontend code or a public repository. The schema scopes projects and tasks to their owner and prevents tasks from referring to another user's project.

This SQL has not yet been applied to a live Supabase project. Test policies with two separate user accounts, including unauthorized reads and writes, before deploying.
