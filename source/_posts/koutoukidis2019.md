---
title: 'Koutoukidis et al. (2019)'
subtitle: 'Association of weight loss interventions with changes in biomarkers of nonalcoholic fatty liver disease: A systematic review and meta-analysis'
date: 2019/01/01
authors:
- 'Koutoukidis, D A'
- 'Astbury, N M'
- 'Tudor, K E'
- 'Morris, E'
- 'Henry, J A'
- 'Noreik, M'
- 'Jebb, S A'
- 'Aveyard, P'
journal: 'JAMA Internal Medicine'
paper_url: 'https://doi.org/10.1001/jamainternmed.2019.2248'
data_url: 'https://rdrr.io/cran/pimeta/man/nfld.html'
effect_size: 'Mean difference'
count: 25
count_type: effect sizes
tags:
- 'Medicine'
- 'Gastroenterology'
- 'Intervention'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("pimeta")
    data("nfld", package = "pimeta")
    View(nfld)
  after:
  - 'To save it as a spreadsheet, run `write.csv(nfld, "nfld.csv")`.'
---

**SUMMARY:** Randomized trials comparing more-intensive with no or lower-intensity weight loss interventions in adults with nonalcoholic fatty liver disease, with change in body weight.

**NOTE:** The dataset covers change in body weight only; some studies contribute more than one row.

**DATA:** `nfld` in the R package [pimeta](https://rdrr.io/cran/pimeta/man/nfld.html) (GPL).
