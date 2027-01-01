---
title: 'Schuetz et al. (2012)'
subtitle: 'Use of 3x2 tables with an intention to diagnose approach to assess clinical performance of diagnostic tests: Meta-analytical evaluation of coronary CT angiography studies'
date: 2012/01/01
authors:
- 'Schuetz, G M'
- 'Schlattmann, P'
- 'Dewey, M'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.e6717'
data_url: 'https://rdrr.io/cran/CopulaREMADA/man/coronary.html'
effect_size: 'Sensitivity and specificity'
count: 26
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
    data("coronary", package = "CopulaREMADA")
    View(coronary)
  after:
  - 'To save it as a spreadsheet, run `write.csv(coronary, "coronary.csv")`.'
---

**SUMMARY:** Studies of how accurately coronary CT angiography detects coronary artery disease, with counts of non-evaluable results.

**NOTE:** Rows carry no study names.

**DATA:** `coronary` in the R package [CopulaREMADA](https://rdrr.io/cran/CopulaREMADA/man/coronary.html) (GPL).
