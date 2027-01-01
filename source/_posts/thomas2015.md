---
title: 'Thomas et al. (2015)'
subtitle: 'Risk of neuropsychiatric adverse events associated with varenicline: Systematic review and meta-analysis'
date: 2015/01/01
authors:
- 'Thomas, K H'
- 'Martin, R M'
- 'Knipe, D W'
- 'Higgins, J P T'
- 'Gunnell, D'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.h1109'
data_url: 'https://rdrr.io/cran/robustmeta/man/varenicline.html'
effect_size: 'Odds ratio'
count: 29
count_type: studies
tags:
- 'Medicine'
- 'Smoking'
- 'Depression'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("robustmeta")
    data("varenicline", package = "robustmeta")
    View(varenicline)
  after:
  - 'To save it as a spreadsheet, run `write.csv(varenicline, "varenicline.csv")`.'
---

**SUMMARY:** Randomized placebo-controlled trials of varenicline, measuring depression as an adverse event.

**NOTE:** The dataset covers depression only and holds event counts. The paper also reports risk differences.

**DATA:** `varenicline` in the R package [robustmeta](https://rdrr.io/cran/robustmeta/man/varenicline.html) (GPL).
