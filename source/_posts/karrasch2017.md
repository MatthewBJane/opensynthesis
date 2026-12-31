---
title: 'Karrasch et al. (2017)'
subtitle: 'Accuracy of FENO for diagnosing asthma: A systematic review'
date: 2017/01/01
authors:
- 'Karrasch, S'
- 'Linde, K'
- 'Rücker, G'
- 'Sommer, H'
- 'Karsch-Völk, M'
- 'Kleijnen, J'
- 'Jörres, R A'
- 'Schneider, A'
journal: 'Thorax'
paper_url: 'https://doi.org/10.1136/thoraxjnl-2016-208704'
data_url: 'https://rdrr.io/cran/diagmeta/man/Schneider2017.html'
effect_size: 'Sensitivity and specificity'
count: 26
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Pulmonology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("diagmeta")
    data("Schneider2017", package = "diagmeta")
    View(Schneider2017)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Schneider2017, "Schneider2017.csv")`.'
---

**SUMMARY:** Studies comparing exhaled nitric oxide measurement with a reference standard test for diagnosing asthma, with test results at each cutoff.

**NOTE:** The file lists several cutoffs per study; they were also analyzed in Schneider et al. (2017), Journal of Clinical Epidemiology, 10.1016/j.jclinepi.2017.09.001.

**DATA:** `Schneider2017` in the R package [diagmeta](https://rdrr.io/cran/diagmeta/man/Schneider2017.html) (GPL).
