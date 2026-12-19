# BCS প্রিলি অ্যানালিটিক্স

A Bangla static website for BCS preparation: topic analysis of the 35th–50th BCS preliminary exams, and a most-important-topics list for every subject (prelim + written).

## Pages
- `#home` – all subjects at a glance
- `#focus` – what to study first
- `#deep` – special analyses
- `#topics` – most important topics per subject, prelim list + written term cards (`#topics-bangla`, `#topics-english`, `#topics-bdaffairs`, `#topics-intl`, `#topics-geo`, `#topics-science`, `#topics-ict`, `#topics-math`, `#topics-ethics`)
- `#lit` – Bangla and English literature: question counts by author, era and exam (35th–50th), counted question by question
- `#memo` – memory techniques and mind maps (literature, English roots, key terms per subject), with a self-test mode
- `#rev` – prelim revision: questions repeated across BCS papers, last-minute facts per subject (tick-off list), current affairs 2025–26
- `#spell` – standard Bangla spelling rules with word grids and a quick test per rule
- `#<subject>` – detail page per subject

## Data notes
- 50th BCS prelim questions and their type split are real (from Prothom Alo's published solution).
- Literature counts on `#lit` are real counts of the published 35th–50th prelim questions; the author/era grouping is ours.
- Other topic counts for older exams and the ★ priority marks are estimates, not a paper-by-paper count.
- Recent facts (dates, latest decisions) should be checked before the exam.

## Publish on GitHub Pages
1. Create a repository and push these files (`index.html`, `.nojekyll`, `README.md`).
2. Repository → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<your-username>.github.io/<repo-name>/`.

Everything is in one `index.html` (no build step). Edit the `IMP` object in the script to change the important-topics lists.
