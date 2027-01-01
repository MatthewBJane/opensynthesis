---
title: 'Bonfill Cosp et al. (2001)'
subtitle: 'Strategies for increasing the participation of women in community breast cancer screening'
date: 2001/01/01
authors:
- 'Bonfill Cosp, X'
- 'Marzo Castillejo, M'
- 'Pladevall Vila, M'
- 'Marti, J'
- 'Emparanza, J I'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd002943'
data_url: 'https://rdrr.io/cran/metarep/man/CD002943_CMP001.html'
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
    data("CD002943_CMP001", package = "metarep")
    View(CD002943_CMP001)
  after:
  - 'To save it as a spreadsheet, run `write.csv(CD002943_CMP001, "CD002943_CMP001.csv")`.'
---

**SUMMARY:** Controlled trials of invitation letters for community breast cancer screening, with attendance in each group.

**NOTE:** The dataset covers the invitation letter comparison only.

**DATA:** `CD002943_CMP001` in the R package [metarep](https://rdrr.io/cran/metarep/man/CD002943_CMP001.html) (GPL).
