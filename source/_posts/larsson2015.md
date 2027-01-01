---
title: 'Larsson et al. (2015)'
subtitle: 'Milk consumption and mortality from all causes, cardiovascular disease, and cancer: A systematic review and meta-analysis'
date: 2015/01/01
authors:
- 'Larsson, S C'
- 'Crippa, A'
- 'Orsini, N'
- 'Wolk, A'
- 'Michaëlsson, K'
journal: 'Nutrients'
paper_url: 'https://doi.org/10.3390/nu7095363'
data_url: 'https://rdrr.io/cran/dosresmeta/man/milk_mort.html'
effect_size: 'Hazard ratio'
count: 11
count_type: studies
tags:
- 'Medicine'
- 'Epidemiology'
- 'Dose-Response'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("dosresmeta")
    data("milk_mort", package = "dosresmeta")
    View(milk_mort)
  after:
  - 'To save it as a spreadsheet, run `write.csv(milk_mort, "milk_mort.csv")`.'
---

**SUMMARY:** Prospective studies of milk intake and death from any cause.

**NOTE:** 56 rows, one per intake level, from 11 of the paper's 12 studies; all-cause mortality only.

**DATA:** `milk_mort` in the R package [dosresmeta](https://rdrr.io/cran/dosresmeta/man/milk_mort.html) (GPL).
