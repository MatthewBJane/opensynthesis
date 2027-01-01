---
title: 'Roberts et al. (2007)'
subtitle: 'A systematic review and meta-analysis of set-shifting ability in eating disorders'
date: 2007/01/01
authors:
- 'Roberts, M E'
- 'Tchanturia, K'
- 'Stahl, D'
- 'Southgate, L'
- 'Treasure, J'
journal: 'Psychological Medicine'
paper_url: 'https://doi.org/10.1017/s0033291707009877'
data_url: 'https://rdrr.io/cran/metamisc/man/Roberts.html'
effect_size: 'Standardized mean difference'
count: 14
count_type: studies
tags:
- 'Psychology'
- 'Mental Health'
- 'Executive Functions'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metamisc")
    data("Roberts", package = "metamisc")
    View(Roberts)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Roberts, "Roberts.csv")`.'
---

**SUMMARY:** Studies comparing people with eating disorders and healthy controls on set-shifting tasks.

**NOTE:** The file has 14 of the paper's 15 studies, with only effect sizes and standard errors.

**DATA:** `Roberts` in the R package [metamisc](https://rdrr.io/cran/metamisc/man/Roberts.html) (GPL).
