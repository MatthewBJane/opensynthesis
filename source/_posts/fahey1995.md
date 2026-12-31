---
title: 'Fahey et al. (1995)'
subtitle: 'Meta-analysis of Pap test accuracy'
date: 1995/01/01
authors:
- 'Fahey, M T'
- 'Irwig, L'
- 'Macaskill, P'
journal: 'American Journal of Epidemiology'
paper_url: 'https://doi.org/10.1093/oxfordjournals.aje.a117485'
data_url: 'https://rdrr.io/cran/CopulaREMADA/man/Pap.html'
effect_size: 'Sensitivity and specificity'
count: 59
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("CopulaREMADA")
    data("Pap", package = "CopulaREMADA")
    View(Pap)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Pap, "Pap.csv")`.'
---

**SUMMARY:** Studies comparing Pap test results with histology to assess diagnostic accuracy.

**NOTE:** The dataset has no study names.

**DATA:** `Pap` in the R package [CopulaREMADA](https://rdrr.io/cran/CopulaREMADA/man/Pap.html) (GPL).
