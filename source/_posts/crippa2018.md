---
title: 'Crippa et al. (2018)'
subtitle: 'Red and processed meat consumption and risk of bladder cancer: A dose-response meta-analysis of epidemiological studies'
date: 2018/01/01
authors:
- 'Crippa, A'
- 'Larsson, S C'
- 'Discacciati, A'
- 'Wolk, A'
- 'Orsini, N'
journal: 'European Journal of Nutrition'
paper_url: 'https://doi.org/10.1007/s00394-016-1356-0'
data_url: 'https://rdrr.io/cran/dosresmeta/man/red_bc.html'
effect_size: 'Risk ratio'
count: 12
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
    data("red_bc", package = "dosresmeta")
    View(red_bc)
  after:
  - 'To save it as a spreadsheet, run `write.csv(red_bc, "red_bc.csv")`.'
---

**SUMMARY:** Cohort and case-control studies of red meat intake and the risk of bladder cancer.

**NOTE:** 51 rows, one per intake level, from 12 of the paper's 13 studies; red meat only, not processed meat.

**DATA:** `red_bc` in the R package [dosresmeta](https://rdrr.io/cran/dosresmeta/man/red_bc.html) (GPL).
