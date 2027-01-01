---
title: 'Menke and Kowalski (2016)'
subtitle: 'Diagnostic accuracy and utility of coronary CT angiography with consideration of unevaluable results: A systematic review and multivariate Bayesian random-effects meta-analysis with intention to diagnose'
date: 2016/01/01
authors:
- 'Menke, J'
- 'Kowalski, J'
journal: 'European Radiology'
paper_url: 'https://doi.org/10.1007/s00330-015-3831-z'
data_url: 'https://rdrr.io/cran/CopulaREMADA/man/MK2016.html'
effect_size: 'Sensitivity and specificity'
count: 30
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("CopulaREMADA")
    data("MK2016", package = "CopulaREMADA")
    View(MK2016)
  after:
  - 'To save it as a spreadsheet, run `write.csv(MK2016, "MK2016.csv")`.'
---

**SUMMARY:** Prospective studies comparing coronary CT angiography with catheter angiography for detecting coronary artery disease, including unevaluable scans.

**NOTE:** No study names are listed among the columns.

**DATA:** `MK2016` in the R package [CopulaREMADA](https://rdrr.io/cran/CopulaREMADA/man/MK2016.html) (GPL).
