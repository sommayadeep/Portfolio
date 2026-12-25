# Portfolio upgrade · local review

Branch upgrade/evidence starts at 15efe53. No push, merge, deployment, domain transfer or remote migration. Review at http://localhost:3126 with database writes disabled. The old deployment remains the rollback point.

## Evidence and scope

The supplied one-page public/sommayadeep-CV.pdf supports the two internship titles, dates, responsibilities, SRM degree, semester-four CGPA, skills, university hackathon placement and MongoDB credential. These are résumé statements, without independent credential checks. No ETHGlobal placement or participation claimed. Availability is based on the owner's stated goal. Review first-person project attribution before release, especially collaborative work. Project repositories establish technical behaviour, not exclusive authorship.

| Study | Evidence under github.com/sommayadeep | Screenshot in public | Capture source |
|---|---|---|---|
| RoleYukti | [Matching](https://github.com/sommayadeep/RoleYukti/blob/HEAD/src/lib/match.ts), README and tests | roleyukti.webp | https://roleyukti.vercel.app |
| TRUSTORA | [Escrow](https://github.com/sommayadeep/TrustOra/blob/HEAD/packages/contracts/contracts/TrustoraEscrow.sol), README and web tests | trustora.webp | Local app from public repository, no public demo |
| ASTRA | [Agent router, retrieval and providers](https://github.com/sommayadeep/ASTRA-powered-by-AIPOS/tree/HEAD/backend/app/services) | astra-powered-by-aipos.webp | https://astra-by-aipos.vercel.app |
| BookLens | [Retrieval](https://github.com/sommayadeep/booklens/blob/HEAD/backend/books/services/rag.py) and README | booklens-eta.webp | https://booklenz.vercel.app/login, sign-in only |
| CertiTrust | [Contract](https://github.com/sommayadeep/Certi-Trust/blob/HEAD/contracts/CertificateVerification.sol) and README | certi-trustz.webp | https://certi-trustz.vercel.app identifies Fuji, documentation describes Sepolia |
| Purple Beans | [Admin routes](https://github.com/sommayadeep/Purple-Beans/tree/HEAD/frontend/src/app/admin), auth routes, frontend dependencies and résumé | purple-beans.webp | https://purple-beans.vercel.app |

[Banking source](https://github.com/sommayadeep/upskillcampus/blob/HEAD/BankingInformationSystem.java) confirms validation and transaction logic. [Leakage analysis](https://github.com/sommayadeep/feature-selection-leakage-study) and [turbofan results](https://github.com/sommayadeep/turbofan-rul-prediction) supply the reported tables. No training rerun. Ran the [ID3 example](https://github.com/sommayadeep/Machine-Learning-/blob/HEAD/id3_cricket.py) locally. Public demo checks cover landing screens only. No payments, wallet signatures, private workspaces or AI inference tested.

## Verification

- Production Next build, ESLint and TypeScript passed. Local API returned 32 eligible projects. Removed the hardcoded total, unconditional license claims, duplicated carousel and conflicting static crawler files. GitHub refresh occurs on demand after 15 minutes. GitHub size zero can delay newly populated repositories. On provider failure the last successful public snapshot can remain stale until refresh. Without storage only the process cache and curated fallback are available. Review automatically inferred categories in admin. Only reviewed demos and admin-provided links are published.
- Four Node tests passed. PGlite executed the PostgreSQL migration with local roles, permissions, duplicate checks and five-request limit per 15 minutes. Mocked GitHub pagination, refresh, discovery and HTTP 429. Mocked Turnstile rejection and success, invalid input, storage order, duplicate and throttled requests, Resend acceptance and failure. No real notification sent.
- Four public Playwright tests passed and one authenticated fixture test passed separately. Public HTML routes, six studies, PDF headers and signature, navigation, validation, directory controls, structured data, robots and sitemap checked. Chrome overflow checks at 320, 375, 390, 430, 768, 1024, 1440 and 1920. Axe reported zero violations for tested tags at 390 and 1440 on public pages and login, plus desktop dashboard fixture. Automated checks cannot certify WCAG compliance. 46 project and evidence URLs returned success. LinkedIn excluded from the link script.
- Local Lighthouse mobile and desktop respectively scored 100/100/100/100 for performance, accessibility, best practices and SEO. LCP 1.9 s and 0.4 s, CLS 0 on both. Single warmed homepage runs without hosted database calls or production CAPTCHA. No field measurements.
- reports/before.webp is the previous live desktop hero. reports/home-1440.png and reports/home-390.png show the updated local page. Sticky positioning is disabled only during full-page screenshot capture.

## Release gates

## Homepage slider refinement

The homepage now renders `AllProjectsSlider` from the same `catalog()` data used by `/projects`. The local API returned 32 eligible repositories and the browser test confirmed all 32 cards render. The slider uses CSS scroll snapping, touch and trackpad scrolling, keyboard left and right navigation, disabled boundary controls, responsive card counts and a live sync timestamp. No autoplay or second GitHub fetch was introduced.

1. Rotate previously disclosed GitHub, Supabase secret and Resend credentials in the provider consoles before release. Keep secrets outside Git. Configure .env.example names in a separate preview environment. Set NEXT_PUBLIC_SITE_URL to https://deepsaha.vercel.app for the intended canonical domain. The local test command explicitly set it because the prior local setting referenced the old domain. Rebuild after public variable changes.
2. Use a dedicated Supabase project. Run supabase/migrations/001_portfolio.sql once in SQL Editor. Tables deny browser access. The server uses the secret key for writes and the publishable key for Supabase Auth. In Authentication enable email/password, disable public registration and create one confirmed password user matching ADMIN_EMAIL. Set a strong unique password and enable auth rate limits. Visit /login then /admin. Verify a second account is denied. Review all records and overrides before launch. Upload PDFs below 2 MB. Older versions remain private in the table, the bundled original remains public. Establish retention and backup rules for recruiter data.
3. Create a real Turnstile widget for the exact preview and production hostnames including deepsaha.vercel.app. Set the matching site and secret keys. Dummy keys are rejected in production. Verify contact action, hostname and expiration in preview. Use Vercel's trusted forwarding headers. Direct self-hosting requires a trusted proxy that replaces client IP headers.
4. Configure the Resend verified sender, API key and recipient. Submit one controlled preview enquiry after approval. Confirm the database row, notification state, inbox and Reply-To. Accepted means provider acceptance only. Failed or pending records require manual follow-up. The new endpoint intentionally requires the database and CAPTCHA before sending. Direct email remains available.
5. Run npm ci, npm run lint, npx tsc --noEmit, npm test, npm run build and npm start -- -p 3126. With Chrome installed run npm run browser -- tests/ui.spec.ts tests/evidence.spec.ts and node tests/links.mjs. For isolated dashboard testing run node tests/mock.mjs and build and start with NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:3188, NEXT_PUBLIC_SUPABASE_ANON_KEY=fixture, SUPABASE_SERVICE_ROLE_KEY=fixture, ADMIN_EMAIL=admin@example.org. Run PORTFOLIO_FIXTURE=1 npm run browser -- tests/admin.spec.ts only on that isolated build. Never deploy fixture settings. Rebuild with real preview settings afterwards.
6. After approval use the Portfolio repository root in Vercel with Next.js defaults. Verify preview before promotion. Keep existing domains unchanged. Roll back through Vercel's previous deployment if necessary. The additive tables can remain intact.

See reports/files.txt for the exact working tree inventory. The obsolete carousel, duplicate static metadata and AppleDouble sidecars are recoverable from Git. Local AGENTS.md predated this task and is excluded.
