---
title: 'Smith-Bindman et al. (2001)'
subtitle: 'Second-trimester ultrasound to detect fetuses with Down syndrome: A meta-analysis'
date: 2001/01/01
authors:
- 'Smith-Bindman, R'
- 'Hosmer, W'
- 'Feldstein, V A'
- 'Deeks, J J'
- 'Goldberg, J D'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.285.8.1044'
data_url: 'https://rdrr.io/cran/CopulaREMADA/man/Down.html'
effect_size: 'Sensitivity and specificity'
count: 11
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Obstetrics'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("CopulaREMADA")
    data("Down", package = "CopulaREMADA")
    View(Down)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Down, "Down.csv")`.'
---

**SUMMARY:** Studies of how accurately a short upper arm or thigh bone on second-trimester ultrasound detects Down syndrome.

**NOTE:** Covers two of the seven ultrasound markers (shortened humerus and femur); the file has no study names.

**DATA:** `Down` in the R package [CopulaREMADA](https://rdrr.io/cran/CopulaREMADA/man/Down.html) (GPL).
