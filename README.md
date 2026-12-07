# RaiLoversPK — Official Website

The official website and digital home of **RaiLoversPK**, featuring Pakistan railway content, train journeys, railway reviews, videos, articles, and community features.

🌐 **Website:** https://therails.pk  
📺 **YouTube:** RaiLoversPK

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19
- **Styling:** CSS, CSS variables, responsive layouts, and custom components
- **Typography:** Self-hosted Inter and Bebas Neue fonts
- **Backend / data:** Firebase and Cloud Firestore
- **Admin services:** Firebase Authentication and Firebase Admin SDK
- **Video content:** YouTube Data API integration
- **Rich-text authoring:** Tiptap
- **Email:** EmailJS
- **Hosting / deployment:** Vercel
- **Performance monitoring:** Vercel Speed Insights
- **Analytics:** Google Analytics

---

## Website Features

- Responsive RaiLoversPK website and navigation
- Railway articles, blog posts, and journey content
- Train information and railway reviews
- YouTube video content and channel integration
- Admin area for managing website content
- Contact form and community interactions
- Blog comments and reactions
- Public review and rating features
- Donation/support pages
- Light/dark theme support
- SEO metadata, Open Graph metadata, and web app manifest
- Self-hosted fonts and performance optimizations

Feature availability and data are managed by the application and its Firebase configuration.

---

## Project Structure

The repository uses the Next.js App Router. Key areas include:

```text
app/
  api/                 # Server API routes
  admin/               # Admin pages
  blogs/               # Blog detail pages
  reviews/              # Review pages
  contact/              # Contact page
  layout.jsx            # Root layout, metadata, fonts and global providers
  globals.css           # Global styles
  site-v2.css           # Site-wide design system and UI overrides

components/
  admin/                # Admin UI and content forms
  Nav.jsx               # Site navigation
  Footer.jsx            # Site footer
  BlogReactions.jsx     # Blog reactions
  Comments.jsx          # Blog comments

lib/
  api-helpers.js        # API response, authorization, rate-limit and cache helpers
  firebase.js           # Firebase client integration
  firebase-admin.js     # Firebase Admin SDK integration

public/
  fonts/                # Self-hosted font files
  site.webmanifest      # PWA / install metadata
```

The project may contain additional routes and components beyond this overview.

---

## Getting Started

### Requirements

- Node.js compatible with the installed Next.js version
- npm
- Firebase project credentials for the features you want to run locally

### Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Production build

```bash
npm run build
npm start
```

---

## Environment Variables

Create a local `.env.local` file in the project root. Configure only the variables used by the features you enable. Never commit real credentials or private keys.

Typical Firebase client configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

YouTube integration:

```env
NEXT_PUBLIC_YT_KEY=
NEXT_PUBLIC_YT_CHANNEL=
```

Other integrations may require EmailJS, image-hosting, or Firebase Admin credentials. Check the relevant implementation files for the exact variable names before configuring them.

### Admin API authorization

Privileged API routes use Firebase ID-token verification and a **server-only** UID allowlist:

```env
ADMIN_UIDS=your-firebase-auth-uid
```

- Add the Firebase Authentication **UID**, not an email address.
- Multiple admin UIDs can be comma-separated.
- Configure this variable in Vercel for the environments you deploy (Production / Preview / Development as applicable).
- Do **not** prefix it with `NEXT_PUBLIC_`; it must remain server-side.
- Redeploy after changing environment variables.
- If the variable is missing or empty, protected API routes intentionally reject admin requests.

Never put Firebase service-account JSON, private keys, passwords, or other secrets in source control or in client-side environment variables.

---

## Security Notes

The application includes several application-layer protections:

- Protected API routes verify Firebase ID tokens and check the UID against the server-side `ADMIN_UIDS` allowlist.
- Individual post and review API lookups do not expose unpublished records.
- Blog rich HTML is sanitized against an allowlist before it is inserted into the page.
- The previous Vercel deployment webhook endpoint has been removed; no Vercel webhook secret is required by the current application.

**Important:** These protections do not replace Firestore Security Rules. Some admin and public features communicate with Firestore directly from the browser. Review and test collection-specific Firestore rules before treating the database as secured. Public comments, reactions, ratings, contact messages, donations, and admin CRUD operations need carefully scoped permissions.

The repository's security hardening is an ongoing process, not a certification or guarantee of complete security. Build checks, dependency audits, staging-flow tests, and live security testing should be run before production security sign-off.

---

## Deployment

The site is deployed on Vercel and connected to the GitHub repository.

For a typical deployment:

1. Push changes to the configured Git branch.
2. Vercel builds and deploys the commit automatically when Git integration is enabled.
3. Check the deployment logs and test the deployed website.

Before merging or deploying significant changes, run:

```bash
npm run build
```

Ensure required environment variables are configured in the Vercel project settings.

---

## Branding and Metadata

The root metadata is configured in `app/layout.jsx`, including:

- Website title and description
- SEO keywords
- Open Graph metadata
- Google site verification
- Favicon and Apple touch icon references
- Web app manifest
- Theme color

Static assets belong in `public/`. Keep the icon filenames referenced by `app/layout.jsx` and `public/site.webmanifest` in sync when updating favicon assets.

---

## Contributing

1. Create a feature branch.
2. Make focused changes and preserve existing website functionality.
3. Run the production build.
4. Test affected pages and user flows.
5. Open a pull request with a clear summary and testing notes.

---

## Project

**RaiLoversPK** — documenting Pakistan's railways, one journey at a time. 🚆
