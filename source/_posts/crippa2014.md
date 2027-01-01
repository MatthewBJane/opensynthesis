---
title: 'Crippa et al. (2014)'
subtitle: 'Coffee consumption and mortality from all causes, cardiovascular disease, and cancer: A dose-response meta-analysis'
date: 2014/01/01
authors:
- 'Crippa, A'
- 'Discacciati, A'
- 'Larsson, S C'
- 'Wolk, A'
- 'Orsini, N'
journal: 'American Journal of Epidemiology'
paper_url: 'https://doi.org/10.1093/aje/kwu194'
data_url: 'https://rdrr.io/cran/dosresmeta/man/coffee_mort.html'
effect_size: 'Risk ratio'
count: 15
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
    data("coffee_mort", package = "dosresmeta")
    View(coffee_mort)
  after:
  - 'To save it as a spreadsheet, run `write.csv(coffee_mort, "coffee_mort.csv")`.'
---

**SUMMARY:** Prospective studies of daily coffee intake and death from any cause.

**NOTE:** The dataset covers all-cause mortality only, with 15 of the paper's 21 studies. It has 101 rows, one per intake level.

**DATA:** `coffee_mort` in the R package [dosresmeta](https://rdrr.io/cran/dosresmeta/man/coffee_mort.html) (GPL).
