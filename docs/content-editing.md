# Manage IOTSL content

Open the project’s **Cloud** tab, then **Data**. Tables beginning with `lab_` belong to this website. Public content is separate from private enquiries. Content editors use the Cloud Dashboard, not a publicly exposed administrator page.

## Team: `lab_team`
Add a row for a real, approved member:
- `id`: stable lower-case identifier, for example a hyphenated name.
- `name`, `role`: confirmed public name and role.
- `photo`: approved HTTPS image URL. Use Storage for uploaded media, then save the URL; never store base64.
- `photo_alt`: descriptive name and role.
- `bio`: approved biography; leave null if missing.
- `skills`: an array of human-readable skills, or an empty array.
- `social_links`: an array of objects with `label` and `url`, or an empty array. Only HTTP(S) links are displayed.
- `display_order`: lower numbers appear first.
- `published`: true only once the row is ready for public use.

One founder uses a deliberate portrait-and-purpose layout. Additional members automatically use an adaptive grid. The supplied Cloudinary image is automatically requested with format/quality optimisation and face-aware cropping.

## Programmes: `lab_courses`
Keep `slug` stable after publication because it is the public URL. Required fields are title, discipline, summary, format and status. Discipline must be `software`, `ai`, `data` or `video`.
- `outcomes` and `curriculum`: arrays of readable phrases.
- `duration` and `schedule`: clear public text, or null if unconfirmed.
- `fee`: a confirmed non-negative number, or null. `currency` is a three-letter uppercase currency code, or null. Never enter a guessed price.
- `instructor_id`: a published `lab_team` member ID, or null.
- `status`: `preview` for proposed programmes, `open` only for confirmed registration, `closed` to stop registrations.
- `published`: whether the programme appears in the catalogue.

The four seeded programmes are proposed curricula, not promised course offerings. Preview badges and “to be confirmed” facts remain visible until the corresponding fields are genuinely supplied. The registration form records interest without taking payment.

## Work: `lab_projects`
Publish only work you have permission to share. Fields: slug, title, summary, problem, approach, result, stack, optional approved image URL and published status. Leave result null if no approved outcome is available. New rows are unpublished by default. Do not invent client names, statistics or project results.

## Journal: `lab_posts`
Fields: slug, title, excerpt, body, category, author_name, published_at and published. Use original writing and accurate author/date information. The body is plain text, not executable HTML. Separate sections with a blank line; put each section title on its first line. Inline content is capped at 100KB. Store longer documents as files in Storage and link to them instead.

Two original editorial articles were written for this website; they make no client, award or outcome claims. Replace or expand them through the dashboard when ready.

## Careers: `lab_openings`
Fields: slug, title, location, description, published. Publish confirmed opportunities only. With no published rows the page accurately says there are no open roles. Introductions remain available without implying a vacancy.

## Incoming requests: `lab_intake`
Review kind, name, email, selected service/programme, message, consent, creation time and status. Requests are not emailed automatically. Use the dashboard to follow up, change status, export or remove records. Public users cannot read or write this table directly.

`lab_submission_limits` stores hashed rate-limit identities and timestamps. It is private technical data, not a mailing list. Final retention rules must be approved and maintained through the dashboard or an authorised operational process.

## Publication checklist
1. Verify accuracy, consent and rights to publish.
2. Use null rather than invented facts.
3. Check readable titles, array entries and image alternatives.
4. Publish, reload the preview, and inspect the public page.
5. Rebuild/publish the site to refresh prerendered pages and the domain-configured sitemap.
6. Never place keys or passwords in content rows, public images or frontend environment variables.
