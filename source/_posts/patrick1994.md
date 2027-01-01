---
title: 'Patrick et al. (1994)'
subtitle: 'The validity of self-reported smoking: A review and meta-analysis'
date: 1994/01/01
authors:
- 'Patrick, D L'
- 'Cheadle, A'
- 'Thompson, D C'
- 'Diehr, P'
- 'Koepsell, T'
- 'Kinne, S'
journal: 'American Journal of Public Health'
paper_url: 'https://doi.org/10.2105/ajph.84.7.1086'
data_url: 'https://rdrr.io/cran/mada/man/mada-data.html'
effect_size: 'Sensitivity and specificity'
count: 26
count_type: studies
tags:
- 'Medicine'
- 'Smoking'
- 'Diagnostic Accuracy'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("mada")
    data("smoking", package = "mada")
    View(smoking)
  after:
  - 'To save it as a spreadsheet, run `write.csv(smoking, "smoking.csv")`.'
---

**SUMMARY:** Studies comparing self-reported smoking with biochemical measures to assess the accuracy of self-reports.

**NOTE:** The separate datasets `IAQ` and `SAQ` hold subsets by questionnaire type. Some studies have several 2x2 tables.

**DATA:** `smoking` in the R package [mada](https://rdrr.io/cran/mada/man/mada-data.html) (GPL).
