---
title: 'Gates et al. (2006)'
subtitle: 'Auricular acupuncture for cocaine dependence'
date: 2006/01/01
authors:
- 'Gates, S'
- 'Smith, L A'
- 'Foxcroft, D'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd005192.pub2'
data_url: 'https://rdrr.io/cran/ra4bayesmeta/man/aa.html'
effect_size: 'Odds ratio'
count: 4
count_type: studies
tags:
- 'Medicine'
- 'Alternative Medicine'
- 'Mental Health'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("ra4bayesmeta")
    data("aa", package = "ra4bayesmeta")
    View(aa)
  after:
  - 'To save it as a spreadsheet, run `write.csv(aa, "aa.csv")`.'
---

**SUMMARY:** Randomized trials of ear acupuncture versus sham acupuncture for cocaine dependence, measuring failure to complete treatment.

**NOTE:** The review itself reports risk ratios; the dataset gives counts and log odds ratios.

**DATA:** `aa` in the R package [ra4bayesmeta](https://rdrr.io/cran/ra4bayesmeta/man/aa.html) (GPL).
