---
title: 'Crocker et al. (2018)'
subtitle: 'Impact of patient and public involvement on enrolment and retention in clinical trials: Systematic review and meta-analysis'
date: 2018/01/01
authors:
- 'Crocker, J C'
- 'Ricci-Cabello, I'
- 'Parker, A'
- 'Hirst, J A'
- 'Chant, A'
- 'Petit-Zeman, S'
- 'Evans, D'
- 'Rees, S'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.k4738'
data_url: 'https://rdrr.io/cran/boutliers/man/PPI.html'
effect_size: 'Odds ratio'
count: 19
count_type: studies
tags:
- 'Medicine'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("boutliers")
    data("PPI", package = "boutliers")
    View(PPI)
  after:
  - 'To save it as a spreadsheet, run `write.csv(PPI, "PPI.csv")`.'
---

**SUMMARY:** Studies comparing trial enrollment with and without patient and public involvement in planning or running clinical trials.

**NOTE:** The file has 21 rows, one per intervention, and covers enrollment only.

**DATA:** `PPI` in the R package [boutliers](https://rdrr.io/cran/boutliers/man/PPI.html) (GPL).
