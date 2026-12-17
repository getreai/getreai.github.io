# ReAI PDF attachments: initial evaluation

Reviewed 17 December 2026. This is a design evaluation; PDF upload, reading, and annotation are not implemented.

## Browser-only preview

- The current workspace stores JSON in browser local storage. It is not suitable as the only copy of research files; browser storage is subject to quota and eviction, and clearing site data can remove it. Large PDFs would make JSON backups impractical. [MDN: storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
- A future offline prototype could store file blobs in IndexedDB and annotations separately, with explicit export and storage-error handling. That would still be browser/device-local and require an attachment-aware backup format and migration tests.

## Account-based storage later

- Private object storage could hold PDF files while database records store ownership, metadata, and annotations. Enforce per-user access to both objects and records, validate file type and size, and design deletion and backup behavior before launch.
- Supabase currently lists 1 GB file storage and 5 GB egress on its free plan, plus inactivity limits; pricing and quotas can change. PDF files, thumbnails, downloads, and backups can consume these limits. [Supabase pricing](https://supabase.com/pricing)
- A browser PDF viewer could display user-provided files and store page-linked highlights separately. Verify the selected viewer's license, accessibility, security updates, and ability to preserve annotations across PDF revisions. Avoid bypassing publisher access restrictions.

## Recommendation

Keep references and links in the preview for now. Design and test local IndexedDB storage or private cloud storage only after choosing an explicit backup, privacy, quota, and cross-device strategy. Do not store PDFs in the current local-storage JSON records.
