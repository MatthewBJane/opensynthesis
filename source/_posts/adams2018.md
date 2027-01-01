---
title: 'Adams et al. (2018)'
subtitle: 'Fluvastatin for lowering lipids'
date: 2018/01/01
authors:
- 'Adams, S P'
- 'Sekhon, S S'
- 'Tsang, M'
- 'Wright, J M'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd012282.pub2'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.adams.html'
effect_size: 'Mean difference'
count: 32
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.adams", package = "altmeta")
    View(dat.adams)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.adams, "dat.adams.csv")`.'
---

**SUMMARY:** Trials of fluvastatin 20 mg per day measuring change in HDL cholesterol.

**NOTE:** The dataset covers one 20 mg/day analysis from the review and has only effect sizes and variances, without study names.

**DATA:** `dat.adams` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.adams.html) (GPL).
