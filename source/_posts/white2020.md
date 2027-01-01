---
title: 'White (2020)'
subtitle: 'Structural colours reflect individual quality: A meta-analysis'
date: 2020/01/01
authors:
- 'White, T E'
journal: 'Biology Letters'
paper_url: 'https://doi.org/10.1098/rsbl.2020.0001'
data_url: https://wviechtb.github.io/metadat/reference/dat.white2020.html
effect_size: 'Correlation'
count: 41
count_type: studies
tags:
- Ecology
- Evolution
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.white2020", package = "metadat")
    View(dat.white2020)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.white2020, "dat.white2020.csv")`.'
---

**SUMMARY:** How structural colors used in sexual signaling relate to individual quality, with 186 effect sizes from 28 species.

**DATA:** `dat.white2020` in the R package [metadat](https://wviechtb.github.io/metadat/).
