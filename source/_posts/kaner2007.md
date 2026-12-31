---
title: 'Kaner et al. (2007)'
subtitle: 'Effectiveness of brief alcohol interventions in primary care populations'
date: 2007/01/01
authors:
- 'Kaner, E F S'
- 'Dickinson, H O'
- 'Beyer, F R'
- 'Campbell, F'
- 'Schlesinger, C'
- 'Heather, N'
- 'Saunders, J B'
- 'Burnand, B'
- 'Pienaar, E D'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd004148.pub3'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.kaner.html'
effect_size: 'Risk difference'
count: 13
count_type: studies
tags:
- 'Medicine'
- 'Primary Care'
- 'Intervention'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.kaner", package = "altmeta")
    View(dat.kaner)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.kaner, "dat.kaner.csv")`.'
---

**SUMMARY:** Randomized trials of brief alcohol interventions versus control in primary care patients, with event counts per group.

**NOTE:** The dataset covers one binary outcome, not named in the documentation. The review's main result is a mean difference in grams of alcohol per week.

**DATA:** `dat.kaner` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.kaner.html) (GPL).
