---
title: 'Rotenstein et al. (2016)'
subtitle: 'Prevalence of depression, depressive symptoms, and suicidal ideation among medical students: A systematic review and meta-analysis'
date: 2016/01/01
authors:
- 'Rotenstein, L S'
- 'Ramos, M A'
- 'Torre, M'
- 'Segal, J B'
- 'Peluso, M J'
- 'Guille, C'
- 'Sen, S'
- 'Mata, D A'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.2016.17324'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.beck17.html'
effect_size: 'Proportion'
count: 6
count_type: studies
tags:
- 'Medicine'
- 'Depression'
- 'Education'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.beck17", package = "altmeta")
    View(dat.beck17)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.beck17, "dat.beck17.csv")`.'
---

**SUMMARY:** Studies of medical students screened with the Beck Depression Inventory, with the share scoring 17 or higher.

**NOTE:** The dataset covers only the 6 studies using a Beck Depression Inventory score of at least 17.

**DATA:** `dat.beck17` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.beck17.html) (GPL).
