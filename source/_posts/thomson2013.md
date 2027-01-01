---
title: 'Thomson et al. (2013)'
subtitle: 'Wound drainage after axillary dissection for carcinoma of the breast'
date: 2013/01/01
authors:
- 'Thomson, D R'
- 'Sadideen, H'
- 'Furniss, D'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd006823.pub2'
data_url: 'https://rdrr.io/cran/metarep/man/CD006823_CMP001.html'
effect_size: 'Odds ratio'
count: 7
count_type: studies
tags:
- 'Medicine'
- 'Surgery'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metarep")
    data("CD006823_CMP001", package = "metarep")
    View(CD006823_CMP001)
  after:
  - 'To save it as a spreadsheet, run `write.csv(CD006823_CMP001, "CD006823_CMP001.csv")`.'
---

**SUMMARY:** Randomized trials comparing wound drainage with no drainage after axillary dissection for breast cancer, measuring seroma formation.

**NOTE:** The dataset covers one outcome, seroma formation, as event counts per group.

**DATA:** `CD006823_CMP001` in the R package [metarep](https://rdrr.io/cran/metarep/man/CD006823_CMP001.html) (GPL).
