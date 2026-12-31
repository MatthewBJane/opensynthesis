---
title: 'Larsson et al. (2006)'
subtitle: 'Milk, milk products and lactose intake and ovarian cancer risk: A meta-analysis of epidemiological studies'
date: 2006/01/01
authors:
- 'Larsson, S C'
- 'Orsini, N'
- 'Wolk, A'
journal: 'International Journal of Cancer'
paper_url: 'https://doi.org/10.1002/ijc.21305'
data_url: 'https://rdrr.io/cran/dosresmeta/man/milk_ov.html'
effect_size: 'Risk ratio'
count: 9
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
- 'Epidemiology'
- 'Dose-Response'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("dosresmeta")
    data("milk_ov", package = "dosresmeta")
    View(milk_ov)
  after:
  - 'To save it as a spreadsheet, run `write.csv(milk_ov, "milk_ov.csv")`.'
---

**SUMMARY:** Case-control and cohort studies of milk intake and the risk of ovarian cancer.

**NOTE:** 37 rows, one per intake level; milk intake only.

**DATA:** `milk_ov` in the R package [dosresmeta](https://rdrr.io/cran/dosresmeta/man/milk_ov.html) (GPL).
