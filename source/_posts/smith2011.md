---
title: 'Smith et al. (2011)'
subtitle: 'Diagnostic accuracy of ultrasound for rotator cuff tears in adults: A systematic review and meta-analysis'
date: 2011/01/01
authors:
- 'Smith, T O'
- 'Back, T'
- 'Toms, A P'
- 'Hing, C B'
journal: 'Clinical Radiology'
paper_url: 'https://doi.org/10.1016/j.crad.2011.05.007'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.smith.html'
effect_size: 'Sensitivity and specificity'
count: 30
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.smith", package = "altmeta")
    View(dat.smith)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.smith, "dat.smith.csv")`.'
---

**SUMMARY:** Studies comparing ultrasound with surgical findings for detecting partial thickness rotator cuff tears in adults.

**NOTE:** The dataset covers partial thickness tears only.

**DATA:** `dat.smith` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.smith.html) (GPL).
