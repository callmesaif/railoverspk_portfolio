# RaiLoversPK security hardening — deployment checklist

This branch adds application-layer protections. It does **not** certify the deployed site or replace Firestore Security Rules, a penetration test, or provider-side configuration.

## Required Vercel environment variables

Set these in **Production** and **Preview** as appropriate, then redeploy:

| Variable | Scope | Value |
| --- | --- | --- |
| `ADMIN_UIDS` | Server-only | Comma-separated Firebase Authentication UIDs allowed to call privileged API routes. |
| `NEXT_PUBLIC_ADMIN_UIDS` | Public/client | The same comma-separated Firebase Authentication UIDs. This is only a UI gate; it is not a secret and does not replace server authorization. |
| `VERCEL_WEBHOOK_SECRET` | Server-only | The signing secret for the Vercel webhook configured to call `/api/webhooks/vercel`. |

**Important:** If `ADMIN_UIDS` is missing or empty, privileged API routes intentionally fail closed with 401. If `NEXT_PUBLIC_ADMIN_UIDS` is missing or empty, the admin UI redirects to login. Add the exact Firebase Auth UID, not an email address or password. Never commit service-account JSON, private keys, webhook secrets, or passwords.

## Firestore rules are a release blocker

The repository currently has no checked-in Firestore rules file, so the deployed rules could not be reviewed or safely replaced here. This matters because admin screens currently read and write Firestore directly from the browser (including posts, trains, reviews, and daily reports). Client-side route guards do not protect those database operations.

Before calling the site secured:
1. Open Firebase Console → Firestore Database → Rules and export/review the currently deployed rules.
2. Ensure public visitors can only read the intended published/public documents and can only create the specific public records the product needs (comments, reactions, ratings, contact messages, donations, etc.).
3. Ensure all admin create/update/delete operations require a trusted server-issued custom claim such as `request.auth.token.admin == true`, not merely a signed-in user or a UID exposed in client code.
4. Test each public flow and every admin CRUD screen in a staging Firebase project before deploying rules to production.

Do not paste service-account credentials, passwords, private keys, or webhook secrets into chat or GitHub. A Firebase Auth UID is not a password, but can be shared only if needed for allowlist configuration.

## Changes in this branch

- Server-side privileged API authorization now requires both a valid Firebase ID token and membership in the server-only `ADMIN_UIDS` allowlist.
- The admin UI uses `NEXT_PUBLIC_ADMIN_UIDS` as a convenience gate; the server check remains authoritative for protected API routes.
- Vercel webhook requests are verified against the raw body using the official `x-vercel-signature` HMAC-SHA1 scheme and constant-time comparison.
- Individual post/review API lookups no longer return unpublished records.
- Rich HTML in blog posts is sanitized against an allowlist before insertion into the DOM.

## Still required before production sign-off

- Review and deploy Firestore Security Rules as described above.
- Confirm the correct Vercel webhook secret and event configuration.
- Run `npm ci`, `npm audit`, and `npm run build`; review/fix findings rather than blindly applying dependency upgrades.
- Test login, admin CRUD, publishing/unpublishing, public posts/reviews, contact form, comments, reactions, ratings, donations, and deployment webhook in preview/staging.
- Configure a production-grade shared rate limiter (the current in-memory limiter is per process/instance and is not sufficient for distributed abuse protection).
- Consider a tailored Content Security Policy after inventorying the app's inline styles/scripts and third-party origins; an overly strict CSP can break existing functionality.

## Verification status

Repository changes have been committed to a feature branch. Build, automated tests, live deployment configuration, deployed Firestore rules, and penetration testing have **not** been verified in this environment. Do not describe the production site as fully secured until the release blockers above are completed.
