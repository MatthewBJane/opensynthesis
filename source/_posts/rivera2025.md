---
title: 'Rivera et al. (2025)'
subtitle: 'Comparison of two diagnostic tests for the detection of temporomandibular disorders: A systematic review and meta-analysis'
date: 2025/01/01
authors:
- 'Rivera, H D'
- 'Rodríguez, C I'
- 'Álvarez-Vaz, R'
- 'Kreiner, M'
journal: 'Odontoestomatología'
paper_url: 'https://doi.org/10.22592/ode2025n45e338'
data_url: https://wviechtb.github.io/metadat/reference/dat.rivera2025.html
effect_size: 'Sensitivity and specificity'
count: 10
count_type: studies
tags:
- Medicine
- Dentistry
- Diagnostic Accuracy
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.rivera2025", package = "metadat")
    View(dat.rivera2025)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.rivera2025, "dat.rivera2025.csv")`.'
---

**SUMMARY:** Accuracy of two short questionnaires for detecting temporomandibular (jaw joint) disorders.

**DATA:** `dat.rivera2025` in the R package [metadat](https://wviechtb.github.io/metadat/).
