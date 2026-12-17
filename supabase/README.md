# ReAI database setup

The SQL files are local design drafts, not instructions to change the hosted project. `schema.sql` covers the original project/task model. `workspace-draft.sql` sketches additional preview data on top of that model, but is not a reviewed migration and does not connect the app to the database. Inspect the existing hosted project and obtain approval for a concrete migration and settings before making changes. Configure authentication redirects and email delivery as part of that review.

The browser may use the project's publishable (or anon) key with row-level security enabled. Never put a service-role or secret key in frontend code or a public repository. The schema scopes projects and tasks to their owner and prevents tasks from referring to another user's project.

The hosted project's existing state has not been verified. Test migrations, deletion behavior, data validation, and policies with two separate user accounts, including unauthorized reads and writes, before enabling accounts. Dependency-cycle protection and safe concurrent recurring-task creation still need a server-side design.
