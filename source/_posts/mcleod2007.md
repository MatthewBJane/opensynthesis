---
title: 'McLeod et al. (2007)'
subtitle: 'Examining the association between parenting and childhood depression: A meta-analysis'
date: 2007/01/01
authors:
- 'McLeod, B D'
- 'Weisz, J R'
- 'Wood, J J'
journal: 'Clinical Psychology Review'
paper_url: 'https://doi.org/10.1016/j.cpr.2007.03.001'
data_url: 'https://rdrr.io/cran/psychmeta/man/data_r_mcleod_2007.html'
effect_size: 'Correlation'
count: 45
count_type: studies
tags:
- 'Psychology'
- 'Depression'
- 'Children'
- 'Child-Parent Relationships'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psychmeta")
    data("data_r_mcleod_2007", package = "psychmeta")
    View(data_r_mcleod_2007)
  after:
  - 'To save it as a spreadsheet, run `write.csv(data_r_mcleod_2007, "data_r_mcleod_2007.csv")`.'
---

**SUMMARY:** Studies of the association between parenting and depression in children.

**NOTE:** The documentation does not describe the columns or the number of rows.

**DATA:** `data_r_mcleod_2007` in the R package [psychmeta](https://rdrr.io/cran/psychmeta/man/data_r_mcleod_2007.html) (GPL).
