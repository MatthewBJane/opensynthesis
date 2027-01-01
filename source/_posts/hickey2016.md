---
title: 'Hickey et al. (2016)'
subtitle: 'Partial breast irradiation for early breast cancer'
date: 2016/01/01
authors:
- 'Hickey, B E'
- 'Lehman, M'
- 'Francis, D P'
- 'See, A M'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd007077.pub3'
data_url: 'https://rdrr.io/cran/metarep/man/CD007077_CMP001.html'
effect_size: 'Odds ratio'
count: 5
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metarep")
    data("CD007077_CMP001", package = "metarep")
    View(CD007077_CMP001)
  after:
  - 'To save it as a spreadsheet, run `write.csv(CD007077_CMP001, "CD007077_CMP001.csv")`.'
---

**SUMMARY:** Randomized trials of partial versus whole breast radiotherapy for early breast cancer, with cosmetic outcome in each group.

**NOTE:** The dataset covers cosmesis only; the review's survival outcomes use hazard ratios. A newer version of the review exists.

**DATA:** `CD007077_CMP001` in the R package [metarep](https://rdrr.io/cran/metarep/man/CD007077_CMP001.html) (GPL).
