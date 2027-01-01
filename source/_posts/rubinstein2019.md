---
title: 'Rubinstein et al. (2019)'
subtitle: 'Benefits and harms of spinal manipulative therapy for the treatment of chronic low back pain: Systematic review and meta-analysis of randomised controlled trials'
date: 2019/01/01
authors:
- 'Rubinstein, S M'
- 'de Zoete, A'
- 'van Middelkoop, M'
- 'Assendelft, W J J'
- 'de Boer, M R'
- 'van Tulder, M W'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.l689'
data_url: 'https://rdrr.io/cran/boutliers/man/SMT.html'
effect_size: 'Mean difference'
count: 17
count_type: studies
tags:
- 'Medicine'
- 'Pain'
- 'Alternative Medicine'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("boutliers")
    data("SMT", package = "boutliers")
    View(SMT)
  after:
  - 'To save it as a spreadsheet, run `write.csv(SMT, "SMT.csv")`.'
---

**SUMMARY:** Randomized trials comparing spinal manipulative therapy with control treatments in adults with chronic low back pain.

**NOTE:** The dataset has 23 comparisons from 17 of the paper's 47 trials; the documentation does not name the outcome or time point.

**DATA:** `SMT` in the R package [boutliers](https://rdrr.io/cran/boutliers/man/SMT.html) (GPL).
