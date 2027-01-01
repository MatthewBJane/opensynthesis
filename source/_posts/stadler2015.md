---
title: 'Stadler et al. (2015)'
subtitle: 'Complex problem solving and intelligence: A meta-analysis'
date: 2015/01/01
authors:
- 'Stadler, M'
- 'Becker, N'
- 'Gödker, M'
- 'Leutner, D'
- 'Greiff, S'
journal: 'Intelligence'
paper_url: 'https://doi.org/10.1016/j.intell.2015.09.005'
data_url: 'https://rdrr.io/cran/metaSEM/man/Stadler15.html'
effect_size: 'Correlation'
count: 47
count_type: studies
tags:
- 'Psychology'
- 'Intelligence'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("Stadler15", package = "metaSEM")
    View(Stadler15)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Stadler15, "Stadler15.csv")`.'
---

**SUMMARY:** Studies correlating performance on complex problem solving tasks with measures of intelligence.

**NOTE:** The file has 60 rows, one per independent sample.

**DATA:** `Stadler15` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/Stadler15.html) (GPL).
