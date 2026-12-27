# Academy spec

An annual membership (USD 990 per student, renewed yearly through Stripe) to video courses that train software engineers to become a Full Stack Forward Deployed Engineer with a focus on AI. Update this file in every phase.

## Decisions

| Decision | Choice | Status |
|---|---|---|
| Video protection | Signed playback and a moving watermark. No DRM | Owner: skip paid protection |
| Web app | This Next.js app. Public pages in `app/(site)/`, academy pages in their own route groups | Phase 0 |
| API | NestJS (Express) in `services/academy-api/`, with its own `package.json` and `tsconfig.json`. Excluded from the root `tsconfig.json` | Proposed |
| Data | Neon Postgres with `pgvector`, Drizzle | Proposed |
| Accounts | Better Auth inside the API | Proposed |
| Address | The browser calls `/api/academy/*`, rewritten to the API, so cookies stay first-party. Webhooks go straight to the API | Proposed |
| Sales | Closed by default (`ACADEMY_SALES_OPEN=false`). The page collects a waitlist | Proposed |

**What no DRM means:** only members get a playable link, and it expires. A skilled member can still save a stream, and screen recording is not blocked. The site must never claim otherwise. The watermark and the playback log make a leak traceable. Video code stays in one module, so DRM can be added later.

## Data model

Every table has `id`, `created_at` and `updated_at`. IDs are random UUIDs.

| Table | Main fields |
|---|---|
| `users`, `sessions`, `accounts`, `verifications`, `passkeys`, `two_factors` | Owned by Better Auth. `users` adds `role`, `display_name`, `legal_name`, `short_code`, `adult_confirmed_at` |
| `waitlist_entries` | `email` (unique), `consent_at`, `confirmed_at`, `utm` |
| `subscriptions` | `user_id`, `stripe_customer_id`, `stripe_subscription_id` (unique), `status`, `period_end`, `cancel_at_period_end`, `past_due_since`, `revoked_at`, `revoked_reason`, `utm`, `immediate_access_requested_at`, `terms_version` |
| `access_grants` | `user_id`, `granted_by`, `reason`, `ends_at`, `revoked_at` |
| `stripe_events` | `event_id` (unique), `type`, `processed_at` |
| `withdrawal_requests` | `email`, `order_reference`, `content`, `submitted_at`, `status`, `subscription_id` |
| `courses` | `slug` (unique), `title`, `summary`, `outcome`, `position`, `status` |
| `modules` | `course_id`, `title`, `position`, `status` |
| `lessons` | `module_id`, `slug`, `title`, `summary`, `notes`, `promptfy_url`, `position`, `status`, `is_preview` |
| `lesson_resources` | `lesson_id`, `label`, `url`, `position` |
| `videos` | `lesson_id`, `mux_asset_id`, `mux_playback_id`, `policy`, `duration`, `status`, `transcript`, `is_current` |
| `playback_sessions` | `user_id`, `lesson_id`, `device_id`, `country`, `ip_prefix`, `last_heartbeat_at`, `ended_at`, `ended_reason`. Deleted after 90 days |
| `lesson_progress` | `user_id` + `lesson_id` (unique), `position`, `watched_ranges`, `completed_at` |
| `assessments` | `kind` (quiz, project, final exam, final project), `course_id`, `module_id`, `pass_mark`, `time_limit`, `rubric`, `status` |
| `questions`, `question_options` | `assessment_id`, `kind`, `body`, `explanation`; `body`, `is_correct`. Correct answers never leave the API before submission |
| `attempts`, `attempt_answers` | `user_id`, `assessment_id`, `question_ids`, `started_at`, `deadline_at`, `submitted_at`, `score`, `passed` |
| `submissions` | `user_id`, `assessment_id`, `repository_url`, `demo_url`, `walkthrough_url`, `explanation`, `status`, `feedback`, `reviewed_by`, `reviewed_at` |
| `posts` | `lesson_id`, `parent_id`, `author_id`, `body`, `video_time`, `is_pinned`, `is_accepted`, `hidden_at`, `deleted_at` |
| `post_votes`, `post_reports` | `post_id` + `user_id` (unique); `reason`, `resolved_at` |
| `certificates` | `user_id`, `code` (unique, 128 random bits), `legal_name`, `requirements_snapshot`, `issued_at`, `revoked_at`, `revoked_reason` |
| `account_flags` | `user_id`, `signal`, `details`, `reviewed_at` |
| `audit_log` | `actor_id`, `action`, `target`, `reason` |

## Who has access

A user is a **member** when one of these is true, and `revoked_at` is empty:

- the subscription is `active`, including one that is cancelled at the end of the paid period
- the subscription is `past_due` and `past_due_since` is less than 7 days ago
- an access grant is valid

A full refund, a matched withdrawal or an open dispute sets `revoked_at`. One function in the API answers this question, and every private endpoint calls it.

## API

All paths start with `/api/academy`. "Own" means the API filters by the signed-in user and never accepts a user ID from the browser.

| Endpoint | Visitor | Signed in | Member | Admin |
|---|---|---|---|---|
| `GET /courses`, `GET /preview` (public details only) | yes | yes | yes | yes |
| `POST /waitlist`, `POST /waitlist/confirm` | yes | yes | yes | yes |
| `POST /withdrawals` | yes | yes | yes | yes |
| `GET /certificates/:code` | yes | yes | yes | yes |
| `/auth/*` | yes | yes | yes | yes |
| `GET /me`, `PATCH /me`, `GET /me/devices`, `DELETE /me/devices/:id` | no | own | own | own |
| `POST /me/export`, `DELETE /me` | no | own | own | own |
| `POST /billing/checkout`, `POST /billing/portal`, `GET /billing` | no | own, verified email | own | own |
| `GET /me/certificate`, `POST /me/certificate` | no | own | own | own |
| `GET /learn`, `GET /learn/lessons/:id` | no | no | yes | yes |
| `POST /learn/lessons/:id/playback`, `POST /playback/:id/heartbeat` | no | no | own | own |
| `POST /assessments/:id/attempts`, `POST /attempts/:id/submit`, `GET /attempts/:id` | no | no | own | own |
| `POST /assessments/:id/submissions`, `GET /submissions/:id` | no | no | own | yes |
| `GET /lessons/:id/posts`, `POST /lessons/:id/posts` | no | no | yes | yes |
| `PATCH /posts/:id`, `DELETE /posts/:id` | no | no | own | yes |
| `POST /posts/:id/vote`, `POST /posts/:id/report` | no | no | yes | yes |
| `/admin/*` | no | no | no | yes, with two-step verification |

`POST /webhooks/stripe` and `POST /webhooks/mux` live on the API's own address. Their signature is the only way in.

Endpoints are private unless they are marked public in code. A test reads the full route list, so a new endpoint without a decision fails the build.

## Open questions for the owner

| Question | Recommendation | Needed by |
|---|---|---|
| Is the course outline right? | Start with the nine drafts in the prompt | Phase 1 |
| Does $990 include VAT? | Yes, so every student pays exactly $990 | Phase 3 |
| Who reviews the terms, privacy and refund text? | A lawyer in Ireland, before sales open | Phase 3 |
| How many lessons must be ready before sales open? | At least the first two courses complete | Phase 4 |
| Who reviews projects, and how fast? | The owner, within five working days | Phase 5 |

## Phases

- [x] 0. Next.js 16, route groups, tests, this spec
- [ ] 1. Sales page and member screens with sample data, for approval
- [ ] 2. API, database, accounts, waitlist
- [ ] 3. Billing in test mode, legal pages
- [ ] 4. Courses, admin, video and player
- [ ] 5. Assessments
- [ ] 6. Questions and answers
- [ ] 7. Certificates
- [ ] 8. AI study assistant, if the owner says yes
- [ ] 9. Launch check

API integration tests against a real Postgres arrive with the API in Phase 2, because there is nothing to test before it.
