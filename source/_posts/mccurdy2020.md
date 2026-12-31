---
title: 'McCurdy et al. (2020)'
subtitle: 'Theories of the generation effect and the impact of generation constraint: A meta-analytic review'
date: 2020/01/01
authors:
- 'McCurdy, M P'
- 'Viechtbauer, W'
- 'Sklenar, A M'
- 'Frankenstein, A N'
- 'Leshikar, E D'
journal: 'Psychonomic Bulletin and Review'
paper_url: 'https://doi.org/10.3758/s13423-020-01762-3'
data_url: https://wviechtb.github.io/metadat/reference/dat.mccurdy2020.html
effect_size: 'Proportion'
count: 126
count_type: studies
tags:
- Psychology
- Memory
- Experimental
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.mccurdy2020", package = "metadat")
    View(dat.mccurdy2020)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.mccurdy2020, "dat.mccurdy2020.csv")`.'
---

**SUMMARY:** Memory for words that people generate themselves versus words they only read, with 1,653 estimates.

**NOTE:** The count is of published articles, which report 310 experiments.

**DATA:** `dat.mccurdy2020` in the R package [metadat](https://wviechtb.github.io/metadat/).
