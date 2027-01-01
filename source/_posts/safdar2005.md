---
title: 'Safdar et al. (2005)'
subtitle: 'Meta-analysis: Methods for diagnosing intravascular device-related bloodstream infection'
date: 2005/01/01
authors:
- 'Safdar, N'
- 'Fine, J P'
- 'Maki, D G'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/0003-4819-142-6-200503150-00011'
data_url: 'https://rdrr.io/cran/bamdit/man/safdar05.html'
effect_size: 'Sensitivity and specificity'
count: 51
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("bamdit")
    data("safdar05", package = "bamdit")
    View(safdar05)
  after:
  - 'To save it as a spreadsheet, run `write.csv(safdar05, "safdar05.csv")`.'
---

**SUMMARY:** Studies of how accurately eight laboratory methods diagnose bloodstream infection caused by intravascular devices such as catheters.

**NOTE:** 78 rows, one per study result. The file labels seven methods and has no separate label for quantitative catheter culture. A correction to the paper was published in 2005.

**DATA:** `safdar05` in the R package [bamdit](https://rdrr.io/cran/bamdit/man/safdar05.html) (GPL).
