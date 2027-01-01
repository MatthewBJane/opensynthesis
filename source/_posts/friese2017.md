---
title: 'Friese et al. (2017)'
subtitle: 'Does self-control training improve self-control? A meta-analysis'
date: 2017/01/01
authors:
- 'Friese, M'
- 'Frankenbach, J'
- 'Job, V'
- 'Loschelder, D D'
journal: 'Perspectives on Psychological Science'
paper_url: 'https://doi.org/10.1177/1745691617697076'
data_url: 'https://rdrr.io/cran/metaselection/man/self_control.html'
effect_size: 'Standardized mean difference'
count: 33
count_type: studies
tags:
- 'Psychology'
- 'Executive Functions'
- 'Intervention'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaselection")
    data("self_control", package = "metaselection")
    View(self_control)
  after:
  - 'To save it as a spreadsheet, run `write.csv(self_control, "self_control.csv")`.'
---

**SUMMARY:** Studies of whether repeatedly practicing self-control improves later self-control, measured with laboratory tasks and everyday outcomes.

**NOTE:** The original data and effect size calculations are at https://osf.io/v7gxf/.

**DATA:** `self_control` in the R package [metaselection](https://rdrr.io/cran/metaselection/man/self_control.html) (GPL).
