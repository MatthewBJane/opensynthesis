---
title: 'Bellamy et al. (2009)'
subtitle: 'Type 2 diabetes mellitus after gestational diabetes: A systematic review and meta-analysis'
date: 2009/01/01
authors:
- 'Bellamy, L'
- 'Casas, J'
- 'Hingorani, A D'
- 'Williams, D'
journal: 'The Lancet'
paper_url: 'https://doi.org/10.1016/s0140-6736(09)60731-5'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.bellamy.html'
effect_size: 'Risk ratio'
count: 20
count_type: studies
tags:
- 'Medicine'
- 'Diabetes'
- 'Obstetrics'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.bellamy", package = "altmeta")
    View(dat.bellamy)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bellamy, "dat.bellamy.csv")`.'
---

**SUMMARY:** Cohort studies comparing women with and without gestational diabetes, with the number who later developed type 2 diabetes.

**DATA:** `dat.bellamy` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.bellamy.html) (GPL).
