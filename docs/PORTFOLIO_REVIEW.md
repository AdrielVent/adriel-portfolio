# Portfolio review — 2026-12-11

## Benchmark (public examples, not a claim about hiring causality)
- [MIT MechE Communication Lab](https://mitcommlab.mit.edu/meche/commkit/portfolio/): choose relevant work, show individual role and technical detail.
- [Caden McCarthy](https://cadenmccarthy.github.io/portfolio/): concise case studies linking predicted and measured loads.
- [Tomas Salvo](https://tomassalvo.com/): build journal; [AIAA 2026 awardees](https://aerospaceamerica.aiaa.org/institute/2026-aiaa-undergraduate-scholarships-and-graduate-awards-recipients-announced/) connects research, industry and student projects.
- [Sam Mazlish](https://www.sammazlish.com/): personal interests integrated with engineering work.
- [ASME service profile](https://www.asme.org/topics-resources/society-news/asme-news/a-journey-of-service-and-scholarship) and [CGIF ScholarSHPE profiles](https://foundation.ceramics.org/news/cgif-awards-2024-25-scholarshpe-recipients/): completed service and technical work.
- [Google Sites preview and publishing](https://support.google.com/sites/answer/9652270?hl=en): separate editing, review and publishing.
- [Reddit UX discussion](https://www.reddit.com/r/UX_Design/comments/1v3tghy/what_gives_away_a_website_as_fully_vibecoded/): anecdotal feedback on repetitive grids and weak hierarchy. Keep existing editorial design and real engineering figures rather than decorative cards.

## Recruiting requirements (current Summer 2027 examples)
- [ASML mechanical analysis](https://www.asml.com/en/careers/find-your-job/internship-mechanical-analysis-engineer-j00356966): analytical and numerical models in a multidisciplinary team.
- [ASML mechanical design](https://www.asml.com/en/careers/find-your-job/internship-mechanical-design-engineer-j00356215): design hardware and use first-principles analysis / FEA.
- [ASML mechanical engineer](https://www.asml.com/en/careers/find-your-job/internship-mechanical-engineer-j00357020): concepts, CAD, analysis, prototypes, test execution, data and troubleshooting.
- [ASME historical awardees](https://www.asme.org/asme-programs/students-and-faculty/scholarships/scholarship-winners), [ScholarSHPE program](https://shpe.org/engage/programs/scholarshpe/): official archives, not evidence of portfolio-based selection.

## Changes
Public projects before experience, separate leadership, public press links, corrected status language, reachable lunar concept and UAV journal, local draft editor. Existing PDF remains unchanged until reviewed. No team review documents or employer-specific figures are added. The source release still requires manual approval.

## Editing workflow
Open draft.html, edit public sections, preview, save on this device, download each changed section JSON. Review and replace the matching assets/data file through an authorized source commit. Local drafts cannot publish or edit private assets. Advanced admin retains the current access checks. Existing 3D publication flags are unchanged. Add real photographs, approved plots, and measured results only after review.

## Future secure owner sign-in
Use a trusted backend and managed identity (Google/GitHub or passkey), owner allowlist, short-lived HttpOnly Secure SameSite session, server-side authorization on each write, CSRF protection, rate limits, exact path allowlist, schema checks, and scoped GitHub App installation credentials kept server-side. Commit to a draft branch and review before publishing. Never use a static JavaScript password or put a token in frontend source. See [OWASP access control](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/), [session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [GitHub App permissions](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app).

## Publication boundary
A Pages allowlist is not a confidentiality boundary for a public source repository. Move any restricted source assets to private storage, review Git history with the owner, and do not re-publish them. See [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). A new branch cannot remove historical copies. No history rewrite or model deletion is performed here.

## Next evidence
Physical heat sink bench test; UAV faculty-approved test plan and measured results; leadership event reports and approved photos; current verified public resume. Framework credit: [Alex Chen, hiring-panel](https://github.com/alexyc9381/hiring-panel-skill).
