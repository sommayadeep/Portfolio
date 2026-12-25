# Local acceptance record

## Final homepage project slider refinement

- Tested — Homepage slider renders every eligible repository from the shared `catalog()` source.
- Tested — Repository count and sync time are rendered from API data.
- Tested — Arrow controls, boundary disabled state, keyboard navigation and responsive containment.
- Tested — Slider test passed against the production build with 32 repositories.
- Implemented — View All Projects action links to the searchable directory.

The 31 acceptance criteria in section 43 are the counting unit. All started Pending. All 31 have code or documentation, 27 are Tested locally and 4 are Blocked for hosted verification. Nested requirements inherit their section status unless noted in the report. Tests cover sampled workflows, not every possible interaction. See REPORT.md for evidence.

Blocked sections 3, 27–30 and 43 share four dependencies. Configure the production Turnstile pair and hostname, apply the SQL migration in a test Supabase project, provision the confirmed admin and verify Resend with one controlled message. No remote changes were authorised. Rate limiting was tested using local PostgreSQL. Unverified ETHGlobal participation and unavailable TrustOra public deployment are omitted. Experience and About remain homepage sections.

# MASTER PROMPT — COMPLETE PROFESSIONAL PORTFOLIO UPGRADE AND PRODUCTION READINESS

## 1. Project mission — Implemented

Act as a senior software architect, full-stack engineer, professional product designer, technical content strategist, security engineer, SEO specialist and QA engineer.

Complete the comprehensive upgrade of my existing portfolio.

Project details:

- Name: Sommayadeep Saha
- Production website: https://deepsaha.vercel.app/
- GitHub repository: https://github.com/sommayadeep/Portfolio
- GitHub profile: https://github.com/sommayadeep
- LinkedIn: https://www.linkedin.com/in/sommayadeep-saha/

The objective is to create a content-rich, technically credible, production-ready engineering portfolio suitable for recruiters hiring Software Development Engineers, Full-Stack Developers and AI/ML Engineers.

Do not build another portfolio from scratch.

Do not modify, delete or reuse my old DeepFolio repository.

Preserve the existing professional light-theme design and working functionality.

## 2. Mandatory execution instructions — Implemented

Previous implementation attempts completed only a few selected requirements.

This time, every requirement must be tracked, implemented and tested.

Before implementation:

1. Inspect the entire current repository.
2. Inspect the live deployment.
3. Read relevant source files.
4. Identify existing working functionality.
5. Identify missing features.
6. Inspect my relevant GitHub repositories.
7. Create a safe development branch.
8. Create a PORTFOLIO_UPGRADE_CHECKLIST.md file.
9. List every requirement with an initial status of Pending.

Allowed completion statuses:

- Pending
- In Progress
- Implemented
- Tested
- Blocked

Do not mark a feature as Tested without executing an appropriate test.

Do not stop after completing cosmetic changes.

Do not report the overall project as complete while mandatory requirements remain unimplemented.

If any task requires credentials, assets or factual information that is unavailable, clearly mark that requirement as Blocked and continue implementing independent features.

Do not ask for existing environment credentials to be pasted into chat.

## 3. Existing working functionality — Blocked

Preserve and protect:

- Next.js application.
- Vercel deployment.
- Existing professional light theme.
- GitHub API integration.
- Automatic repository fetching.
- Resend email delivery.
- Resume route.
- Existing project links that are valid.
- Current personal identity and verified professional information.

Do not introduce regressions.

## 4. Known defects — Tested

Resolve every identified defect:

1. Navbar Hire Me still points directly to email.
2. Cloudflare Turnstile is not implemented.
3. Supabase enquiry storage is not implemented.
4. Admin dashboard is missing.
5. Project screenshots are missing.
6. Detailed engineering case studies are missing.
7. AI/ML research showcase is missing.
8. Hackathons and achievements are missing.
9. Project architecture diagrams are missing.
10. GitHub activity statistics are missing.
11. Project search and filters are missing.
12. Internship contributions are underrepresented.
13. Skills are not categorised.
14. Section numbering is inconsistent.
15. GitHub and LinkedIn icons are generic external-link icons.
16. Public repository count is hardcoded.
17. Homepage and directory reuse an inconvenient carousel.
18. Project-specific links from specialisation cards are not sufficiently precise.
19. Form inputs lack proper visible accessible labels.
20. Contact form does not prevent repeated submissions adequately.
21. Dedicated project pages are not implemented.
22. Public repositories are incorrectly labelled open source without checking licenses.
23. Sitemap does not include all intended public routes.
24. Structured data is incomplete.
25. Mobile navigation needs a better implementation.
26. Important engineering information is not presented with sufficient evidence.

## 5. Final design system — Implemented

Maintain a premium, minimal, recruiter-first design.

Visual direction:

- Professional light theme.
- White or warm-white background.
- Deep charcoal and navy typography.
- Restrained accent colours.
- Inter or Geist fonts.
- Generous but controlled whitespace.
- Consistent typography hierarchy.
- Consistent margins and spacing.
- Subtle borders.
- Minimal shadows.
- Real screenshots.
- Accurate technical diagrams.
- Refined micro-interactions.

Avoid:

- Generic AI gradients.
- Neon colours.
- Excessive glassmorphism.
- Excessive rounded cards.
- Oversized generic headings.
- Decorative numbering.
- Unnecessary badges.
- Generic stock illustrations.
- Excessive empty space.
- Repeated identical card layouts.
- Artificial achievements.
- Fake testimonials.
- Skill percentage progress bars.
- Heavy animations.

Use design tokens for typography, spacing, colours, borders and transitions.

Do not redesign the current visual identity unnecessarily.

## 6. Final information architecture — Tested

Implement:

- `/` — Professional homepage.
- `/projects` — Searchable project directory.
- `/projects/[slug]` — Engineering case studies.
- `/experience` — Detailed professional experience if justified by available content.
- `/research` — Research and machine learning work.
- `/about` — Expanded professional background if needed.
- `/resume` — Stable resume access.
- `/contact` — Recruiter enquiries.
- `/admin` — Protected administration dashboard.

Do not create empty or duplicate pages merely to satisfy route counts.

The homepage must include:

1. Professional navigation.
2. Hero.
3. Career overview.
4. Professional experience.
5. Featured projects.
6. Technical specialisations.
7. Research and applied AI/ML.
8. Engineering skills.
9. Hackathons and achievements.
10. GitHub activity.
11. Education.
12. About.
13. Recruiter contact.
14. Footer.

Retain the engineering approach section only if it contains meaningful project-specific examples.

## 7. Navigation — Tested

Use Sommayadeep Saha as the main personal brand.

Implement:

- Sticky header.
- Active section indicators.
- Experience.
- Projects.
- Research.
- Skills.
- About.
- Contact.
- Hire Me CTA.

Requirements:

- Desktop navigation remains uncluttered.
- Mobile uses an accessible expandable menu.
- Navigation anchors account for the sticky header.
- All routes and links function correctly.
- Keyboard navigation works.
- Menu closes appropriately after selection.

Use an SS monogram for the favicon or very narrow mobile layouts only where necessary.

## 8. Hero — Tested

Preserve the newly improved personal identity.

Display:

Sommayadeep Saha

Software Developer & AI/ML Engineer

Suggested summary:

I build intelligent software systems and full-stack applications, combining practical engineering, applied artificial intelligence and experience delivering real-world products.

Include:

- Availability status.
- Hire Me.
- Download Resume.
- Explore Projects.
- Actual GitHub icon.
- Actual LinkedIn icon.
- Email icon.
- Existing personal portrait.

Do not invent or replace my face.

Avoid unnecessary hero height.

The primary buttons must be visible above unnecessary scrolling on typical desktop screens.

Make the availability status configurable.

All primary Hire Me buttons must navigate to the contact form instead of using mailto.

Keep a separate direct email option.

## 9. Dynamic professional statistics — Tested

Replace the hardcoded repository count.

Fetch eligible public repository statistics dynamically.

Display:

- Expected graduation: 2028.
- Latest verified CGPA.
- Completed internships.
- Public GitHub repository count.

Allow verified profile information to be managed through the admin dashboard.

Do not claim internships are verified without an actual verification mechanism.

Do not fabricate contributions, deployments, stars or professional metrics.

Provide a graceful fallback if GitHub is unavailable.

## 10. Professional background research — Implemented

Inspect my actual relevant GitHub repositories and available professional documents.

Use:

- README files.
- Repository code.
- Dependency manifests.
- Architecture documents.
- Test suites.
- Genuine application screenshots.
- Verified public deployments.
- Latest available resume.
- Verified professional details.

Build an evidence inventory.

For each major portfolio claim, record the supporting source in an internal content documentation file.

Never invent skills, metrics, architecture, awards or professional experience.

Do not blindly copy repository descriptions.

## 11. Professional experience — Tested

Expand the Purple Beans and UniConverge internship sections.

For each role include:

- Company.
- Role.
- Dates.
- Responsibilities.
- Individual contributions.
- Engineering challenges.
- Technology used.
- Verified outcomes.
- Associated project links.

Use approximately three to five meaningful bullet points per role where evidence permits.

Purple Beans:

Investigate actual implementation of full-stack e-commerce functionality, authentication, administration, inventory, order management, responsive design, database integration and payments.

UniConverge:

Investigate Java-based banking management functionality, object-oriented programming, data processing, input validation and transaction workflows.

Use only accurate information supported by the projects and resume.

Do not invent numerical business results.

## 12. Featured engineering projects — Tested

Prioritise:

- RoleYukti.
- TRUSTORA.
- ASTRA.
- BookLens.
- CertiTrust.
- Purple Beans.

Additional projects can be included in the directory or research section:

- CodeInsight-AI.
- MiniOS.
- AlgoViz.
- Other strong verified repositories.

Each featured project must have:

- Genuine application screenshot.
- Project title.
- Category.
- Problem solved.
- Solution summary.
- Individual contribution.
- Main technologies.
- Important engineering features.
- Verified results or testing evidence, if available.
- GitHub link.
- Verified live demo.
- View Case Study link.

Use a visually distinct hierarchy for stronger projects.

Do not present all projects as equally important.

## 13. Genuine project screenshots — Tested

Capture authentic screenshots from my deployed applications or use authentic repository assets.

Requirements:

- Show real working product interfaces.
- Use consistent image aspect ratios.
- Optimise image size and format.
- Use meaningful image alt text.
- Ensure screenshots remain readable.
- Avoid personal or confidential information visible inside project dashboards.

If authentication prevents access, use an existing authorised screenshot or request one from me.

Do not generate fictional interfaces and present them as real product screenshots.

Do not automatically publish private content.

## 14. Dedicated project case studies — Tested

Implement dynamic routes under `/projects/[slug]`.

Create a reusable case study template containing:

1. Project overview.
2. Genuine project screenshot.
3. Problem statement.
4. Proposed solution.
5. My individual contributions.
6. System architecture.
7. Technology stack.
8. Core features.
9. Engineering decisions.
10. Technical challenges.
11. Testing and validation.
12. Verified outcomes.
13. Limitations.
14. Future improvements.
15. Source code and live demo links.

Ensure each case study has its own:

- Page title.
- Description.
- Canonical URL.
- Social sharing metadata.
- Appropriate structured data.

Case study routes must open directly and support sharing.

## 15. RoleYukti case study — Tested

Inspect the actual RoleYukti repository.

Investigate and document verified functionality involving:

- Job description analysis.
- GitHub repository intelligence.
- Evidence-based matching.
- Job eligibility.
- Automated project selection.
- Resume tailoring.
- Application tracking.
- AI-assisted resume generation.
- Authentication.
- Supabase.
- Testing and regression prevention.

Verify current test results before displaying numerical test counts.

Do not claim guaranteed ATS scores or hiring outcomes.

Explain meaningful technical decisions and actual engineering challenges.

Use the verified live demo:

https://roleyukti.vercel.app/

## 16. TRUSTORA case study — Tested

Inspect its actual source code.

Investigate:

- Blockchain escrow.
- Milestone agreements.
- Wallet authentication.
- USDC integration.
- Smart contracts.
- Submission verification.
- On-chain evidence.
- Transaction lifecycle.
- Automated contract testing.

Include ETHGlobal Mumbai participation only if supported by verified evidence.

Do not invent hackathon awards.

The previous trustora.vercel.app demo pointed to an unrelated website.

Do not restore that incorrect URL.

Use only the genuine verified deployment or GitHub source.

## 17. ASTRA case study — Tested

Investigate ASTRA powered by AIPOS.

Present verified details about:

- AI agent orchestration.
- LLM integration.
- Local model support.
- Document intelligence.
- RAG.
- Conversation management.
- Research workflows.
- Backend architecture.

Create an accurate architecture diagram.

Do not describe unimplemented AI capabilities.

## 18. BookLens case study — Tested

Investigate actual functionality involving:

- Document ingestion.
- Text processing.
- Semantic retrieval.
- Vector databases.
- AI-generated analysis.
- Question answering.
- Source citations.
- Frontend and backend integration.

Explain its real technical architecture and practical application.

## 19. CertiTrust and Purple Beans case studies — Tested

For CertiTrust, explain actual blockchain verification, credential issuance, smart contracts and relevant network integrations.

For Purple Beans, explain verified e-commerce architecture, frontend and backend functionality, authentication, administration, database integration and individual internship contributions.

Do not invent features or business metrics.

## 20. Architecture diagrams — Tested

Build accurate technical diagrams for the major featured projects.

Diagrams should represent real components and relationships, such as:

- Frontend.
- API layer.
- Database.
- Authentication.
- AI models.
- Retrieval systems.
- External integrations.
- Smart contracts.

Determine components from actual source code.

Use accessible, responsive diagram layouts.

Ensure diagrams remain readable on mobile.

Do not create generic diagrams solely for decoration.

## 21. Research and applied machine learning — Tested

Implement a meaningful research section.

Investigate:

- feature-selection-leakage-study.
- turbofan-rul-prediction.
- Machine-Learning repositories.
- Other verified relevant research work.

For each project display:

- Research problem.
- Dataset.
- Data preprocessing.
- Algorithms.
- Evaluation method.
- Actual results.
- Limitations.
- Repository link.
- Report or notebook link, where available.

Include actual charts, tables or model comparisons from verified project output.

Do not generate fictional experimental results.

Show my practical machine learning knowledge beyond simply integrating LLM APIs.

## 22. Technical specialisations — Tested

Maintain the existing specialisations:

- Software engineering.
- Full-stack development.
- Applied AI/ML.
- Blockchain and Web3.

Improve them by:

- Connecting each specialisation to specific projects.
- Providing evidence-backed examples.
- Linking directly to corresponding case study pages.
- Removing unnecessary generic descriptions.

Do not create agency-style service marketing content.

## 23. Technical skills categorisation — Tested

Implement structured categories.

Programming Languages:

- C++
- Java
- Python
- JavaScript
- TypeScript

Frontend:

- React
- Next.js
- Tailwind CSS
- Other verified frameworks

Backend:

- Node.js
- Express
- FastAPI
- Django
- Other verified technologies

Databases:

- PostgreSQL
- MongoDB
- Supabase
- SQLite
- Relevant vector databases

AI/ML:

- Machine learning.
- LLM integration.
- RAG.
- AI agents.
- Model evaluation.
- Verified ML libraries.

Blockchain:

- Solidity.
- Smart contracts.
- Web3.
- Verified blockchain integrations.

Engineering Tools:

- Git.
- GitHub.
- Vercel.
- Testing.
- CI/CD where verified.

Only include skills supported by actual experience.

Associate skill categories with relevant project evidence.

Avoid fabricated proficiency percentages.

## 24. Hackathons and achievements — Tested

Implement a dedicated section for real achievements.

Include ETHGlobal Mumbai participation and other verified achievements where evidence exists.

Each entry may contain:

- Event or achievement name.
- Date.
- Description.
- Associated project.
- Verified outcome.
- Evidence link.

Do not create fake awards or placements.

Do not treat internship applications, recruitment assessments or interviews as achievements.

Hide the section or show only verified entries when information is insufficient.

## 25. GitHub activity and synchronisation — Tested

Preserve automatic GitHub API integration.

Improve it to support:

- Dynamic eligible repository count.
- Recently updated repositories.
- Repository stars.
- Language information.
- Verified contribution data where reliably available.
- Repository pagination.
- Runtime cache refresh.
- Rate-limit handling.
- Last successful sync timestamp.
- Graceful fallback.
- Manual refresh from admin.

Automatically discover newly created eligible public repositories without Vercel redeployment.

Exclude:

- Private repositories.
- Archived repositories.
- Empty repositories.
- Unapproved forks.
- Profile README repositories.
- Repositories tagged portfolio-hidden.

Allow administrator overrides.

Keep GitHub credentials server-side.

Do not label public repositories as open source unless their license supports that classification.

## 26. Project directory — Tested

Stop reusing the horizontal carousel as the primary project browsing experience.

Implement `/projects` as a fully functional directory.

Provide:

- Search by project name and description.
- Category filters.
- Programming language filters.
- Technology filters.
- Live demo availability filter.
- Featured project filter.
- Recently updated sorting.
- GitHub star sorting.
- Clear Filters action.
- Project result count.
- Responsive grid.
- Loading and empty states.
- API failure fallback.

Use readable human-friendly project display names.

Preserve original GitHub links.

Avoid duplicate action buttons.

On the homepage, show only curated featured projects and a clean View All Projects CTA.

## 27. Contact form redesign — Blocked

Implement a professional recruiter enquiry form.

Fields:

- Full name.
- Work email.
- Company name.
- Opportunity type.
- Job title.
- Message.
- Optional job posting URL.

Use visible accessible labels.

Implement:

- Zod server-side validation.
- Input length restrictions.
- Proper email validation.
- Optional URL validation.
- Inline error messages.
- Loading state.
- Submit button disabling.
- Duplicate submission protection.
- Successful submission confirmation.
- Network error recovery.
- Accessible status announcements.

Preserve working Resend delivery.

Use the recruiter email as Reply-To rather than as an unverified sender.

Do not send automatic recruiter acknowledgement emails unless sending-domain configuration supports them.

## 28. Supabase integration — Blocked

Use the existing environment configuration.

Implement secure server-side database access.

Create database migrations for:

- recruiter_enquiries.
- notification_logs.
- project_overrides.
- site_settings.
- resume_versions.
- github_sync_logs.

Use appropriate:

- Primary keys.
- Foreign keys.
- Indexes.
- Timestamps.
- Validation constraints.
- Row Level Security policies.

Persist valid recruiter enquiries before sending notifications.

Handle email delivery independently so valid enquiries are not lost if Resend fails.

Never grant public access to recruiter enquiry records.

Keep SUPABASE_SERVICE_ROLE_KEY server-side.

Use the key formats configured for the project.

## 29. Cloudflare Turnstile and rate limiting — Blocked

The environment variables exist but functionality is missing.

Implement actual Turnstile protection.

Use:

NEXT_PUBLIC_TURNSTILE_SITE_KEY

TURNSTILE_SECRET_KEY

Requirements:

- Display the Turnstile widget.
- Collect verification token.
- Send token to backend.
- Verify token with Cloudflare server-side.
- Reject invalid or missing tokens.
- Handle expired tokens.
- Reset widget when necessary.
- Present actionable error feedback.

Do not use test keys in production.

Also implement:

- Honeypot.
- Persistent server-side rate limiting compatible with Vercel.
- Duplicate submission detection.
- Safe request validation.
- Abuse protection.

Do not rely exclusively on in-memory rate limiting in a serverless environment.

## 30. Secure admin dashboard — Blocked

Implement `/admin` with Supabase Authentication.

Allow only the authorised account configured in ADMIN_EMAIL.

Use server-side session verification and authorisation.

Features:

### Recruiter enquiries

- View enquiries.
- Search enquiries.
- Filter by status.
- Mark as read.
- Track opportunity type.
- Review notification status.
- Reply via email.
- Update enquiry status.

### Project management

- Manage featured projects.
- Hide or unhide repositories.
- Override project display names.
- Override descriptions.
- Update screenshots.
- Update live demo URLs.
- Manage project classifications.

### Profile management

- Update availability.
- Update CGPA.
- Update verified profile information.
- Update resume.
- Manage relevant professional content.

### GitHub management

- Refresh repository metadata.
- Display last successful synchronisation.
- Display API failures.

Protect all admin database operations.

Do not rely on frontend redirects alone.

Do not expose private analytics or recruiter data publicly.

## 31. Resume system — Tested

Preserve the independent resume route.

Ensure:

- `/resume` opens a valid PDF.
- Download Resume actually supports downloading.
- Latest resume version can be managed securely.
- The public URL remains stable.
- Resume hosting does not depend on DeepFolio.
- The resume matches verified portfolio information.

## 32. Education and about — Tested

Expand education with:

- SRM University AP.
- B.Tech Computer Science and Engineering.
- AI/ML specialisation.
- 2024–2028.
- Latest verified CGPA.
- Relevant verified coursework.

Improve the About section with a concise, authentic first-person professional overview.

Avoid generic AI-written motivational statements.

Explain my actual engineering interests, practical experience and current professional goals.

## 33. SEO — Tested

Use NEXT_PUBLIC_SITE_URL consistently.

Implement:

- Correct metadata base.
- Self-referencing canonical URLs on each public page.
- Dynamic sitemap covering all published case studies and public pages.
- robots.txt.
- Open Graph metadata.
- Twitter metadata.
- Social preview image.
- Person JSON-LD.
- WebSite JSON-LD.
- Appropriate project structured data.
- GitHub and LinkedIn sameAs links.
- Semantic headings.
- Server-rendered content.
- Internal linking.

Remove conflicting static sitemap and robots files if they duplicate generated routes.

Keep admin routes private and excluded from indexing.

Do not treat robots.txt as a security mechanism.

Preserve existing SEO authority during any future domain migration.

Do not migrate the old domain without approval.

Do not guarantee search rankings.

## 34. Footer — Tested

Implement a professional footer containing:

- Full name.
- Professional title.
- GitHub.
- LinkedIn.
- Email.
- Resume.
- Dynamic copyright year.
- Back to top.

Remove unnecessary decorative content.

## 35. Responsive UI — Tested

Test all public pages and admin layouts at:

320px, 375px, 390px, 430px, 768px, 1024px, 1440px and 1920px.

Requirements:

- No horizontal overflow.
- No clipped text.
- No overlapping components.
- Clear navigation.
- Touch-friendly controls.
- Readable typography.
- Responsive screenshots.
- Responsive architecture diagrams.
- Proper contact form alignment.
- Consistent spacing.
- Accessible mobile menus.

Inspect actual browser screenshots.

Do not assume responsiveness based solely on CSS media queries.

## 36. Accessibility — Tested

Follow WCAG 2.2 AA principles.

Implement:

- Meaningful heading hierarchy.
- Semantic HTML landmarks.
- Visible focus indicators.
- Keyboard navigation.
- Accessible navigation menus.
- Accessible form labels.
- Screen-reader status messages.
- Meaningful alternative text.
- Colour contrast.
- Skip-to-content navigation.
- Reduced-motion support.

Run automated accessibility testing and address discovered issues.

## 37. Animation — Tested

Use restrained transitions and micro-interactions.

Examples:

- Button hover feedback.
- Navigation indicators.
- Subtle project image hover.
- Gentle card transitions.
- Smooth anchor navigation.

Typical duration: 150–300ms.

Respect prefers-reduced-motion.

Avoid custom cursors, scroll hijacking, heavy parallax and animations that delay important professional content.

## 38. Performance — Tested

Optimise:

- Fonts.
- Images.
- JavaScript bundles.
- Server Components.
- Code splitting.
- GitHub requests.
- Cache strategy.
- API responses.
- Layout stability.

Use appropriate Next.js image and font optimisation.

Target:

- Lighthouse Performance: 95+.
- Accessibility: 95+.
- Best Practices: 95+.
- SEO: 95+.

These are targets, not guaranteed claims.

Measure actual results and report them.

## 39. Security and maintainability — Implemented

Perform a complete code-quality and security review.

Requirements:

- Never expose secret API keys.
- Do not commit .env.local.
- Use secure server-side authentication.
- Validate all API input.
- Sanitise untrusted repository content.
- Validate externally supplied links.
- Protect database access.
- Use appropriate HTTP security headers.
- Handle errors safely.
- Avoid unnecessary dependencies.
- Use meaningful TypeScript types.
- Refactor excessively compressed source files into readable components.
- Remove macOS `._` metadata files.
- Update .gitignore.
- Maintain clear architecture and documentation.

## 40. Environment variables — Implemented

Preserve existing variables:

GITHUB_USERNAME

GITHUB_TOKEN

NEXT_PUBLIC_SITE_URL

NEXT_PUBLIC_SUPABASE_URL

NEXT_PUBLIC_SUPABASE_ANON_KEY

SUPABASE_SERVICE_ROLE_KEY

RESEND_API_KEY

CONTACT_EMAIL

CONTACT_FROM_EMAIL

ADMIN_EMAIL

NEXT_PUBLIC_TURNSTILE_SITE_KEY

TURNSTILE_SECRET_KEY

Update `.env.example` with documented placeholders.

Do not overwrite actual credentials.

If new variables are necessary, explain why.

Prefer free-tier infrastructure and avoid introducing unnecessary paid services.

## 41. Mandatory automated tests — Tested

Create and execute tests for:

- All public routes.
- Project case study routes.
- Navigation.
- Search and filters.
- GitHub repository pagination.
- Repository visibility filtering.
- New repository discovery.
- Cache refresh.
- API failure recovery.
- Contact form validation.
- Turnstile verification.
- Rate limiting.
- Duplicate submissions.
- Supabase enquiry storage.
- Resend delivery.
- Notification failure handling.
- Admin authentication.
- Unauthorised admin access.
- Resume access.
- Responsive navigation.
- Accessibility.
- Canonical URLs.
- Sitemap.
- Broken project links.
- Production build.

Use Playwright and appropriate unit and integration testing frameworks.

Mock external email and database services where appropriate.

Do not send repeated real emails to test functionality.

Do not create unnecessary public GitHub repositories for testing.

## 42. Required implementation phases — Implemented

Phase 1: Critical functionality and security.

- Contact form.
- Turnstile.
- Rate limiting.
- Supabase storage.
- Admin authentication.

Phase 2: Technical content.

- Repository research.
- Professional experience.
- Project case studies.
- Genuine screenshots.
- Architecture diagrams.
- Research.
- Skills.
- Achievements.

Phase 3: Professional experience and UI.

- Navigation.
- Homepage hierarchy.
- Featured project showcase.
- Project directory.
- GitHub activity.
- Responsive layout.
- Footer.

Phase 4: SEO and reliability.

- Canonical URLs.
- Sitemap.
- Structured data.
- Accessibility.
- Performance.
- Security.

Phase 5: Verification.

- Automated testing.
- Browser testing.
- Desktop screenshots.
- Mobile screenshots.
- Lighthouse.
- Documentation.

Continue through every phase unless a genuine blocker prevents completion.

## 43. Mandatory final acceptance checklist — Blocked

The overall task cannot be considered complete until the following have been implemented and appropriately tested:

- Tested — Professional full-name branding.
- Tested — Functional mobile menu.
- Tested — All Hire Me buttons connect to the recruiter form.
- Tested — Recognisable GitHub and LinkedIn icons.
- Tested — Dynamic repository statistics.
- Tested — Expanded internship experience.
- Tested — Featured project screenshots.
- Tested — Dedicated project case studies.
- Tested — Accurate project architecture diagrams.
- Tested — Research and machine learning showcase.
- Tested — Verified achievements section where evidence exists.
- Tested — Categorised technical skills.
- Tested — Searchable project directory.
- Tested — Functional project filters.
- Tested — Automatic GitHub discovery.
- Tested — GitHub error recovery.
- Tested — Working independent resume.
- Blocked — Turnstile protection.
- Tested — Persistent rate limiting.
- Blocked — Supabase enquiry storage.
- Blocked — Working Resend notifications.
- Blocked — Secure administrator dashboard.
- Tested — Correct SEO metadata.
- Tested — Complete dynamic sitemap.
- Tested — Professional structured data.
- Tested — Responsive desktop and mobile layouts.
- Tested — Accessibility checks.
- Tested — Broken-link checks.
- Tested — Production build.
- Tested — Automated test execution.
- Tested — Accurate final documentation.

Any blocked item must include a specific reason and the steps required to complete it.

## 44. Final reporting requirements — Implemented

Update PORTFOLIO_UPGRADE_CHECKLIST.md throughout implementation.

Provide a final report containing:

- Total requirements.
- Implemented requirements.
- Tested requirements.
- Blocked requirements.
- Exact files modified.
- Actual project screenshots used.
- Sources supporting professional claims.
- Database migrations.
- Authentication configuration.
- Environment setup.
- Test results.
- Production build results.
- Lighthouse measurements.
- Desktop screenshots.
- Mobile screenshots.
- Remaining issues.
- Exact manual setup requirements.

Do not substitute a list of planned improvements for implemented work.

Do not claim that Supabase is integrated merely because environment variables are configured.

Do not claim that Turnstile works merely because its widget appears.

Do not claim that a project has a case study when it only displays a generic description.

Do not claim that a successful build proves all functionality works.

## 45. Deployment instructions — Implemented

Complete the implementation on the development branch.

Run all tests and inspect the result.

Prepare the project for Vercel deployment.

Do not merge into production, deploy production changes or transfer domains without my explicit approval.

Do not delete existing deployments.

Preserve the previous working version for rollback.

## FINAL DIRECTIVE

Complete the entire professional portfolio upgrade, not just another partial visual refinement.

The result must be:

- Professional.
- Content-rich.
- Evidence-backed.
- Recruiter-friendly.
- Responsive.
- Secure.
- Fast.
- Maintainable.
- Fully functional.

The portfolio should communicate the depth of my actual engineering abilities rather than simply list projects or generic technical skills.

Implement, validate and document every requirement. Clearly disclose any blocked or unfinished work.
