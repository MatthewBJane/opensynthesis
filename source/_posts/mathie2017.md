---
title: 'Mathie et al. (2017)'
subtitle: 'Randomised, double-blind, placebo-controlled trials of non-individualised homeopathic treatment: Systematic review and meta-analysis'
date: 2017/01/01
authors:
- 'Mathie, R T'
- 'Ramparsad, N'
- 'Legg, L A'
- 'Clausen, J'
- 'Moss, S'
- 'Davidson, J R T'
- 'Messow, C M'
- 'McConnachie, A'
journal: 'Systematic Reviews'
paper_url: 'https://doi.org/10.1186/s13643-017-0445-3'
data_url: 'https://rdrr.io/cran/metaviz/man/homeopath.html'
effect_size: 'Standardized mean difference'
count: 54
count_type: studies
tags:
- 'Medicine'
- 'Alternative Medicine'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaviz")
    data("homeopath", package = "metaviz")
    View(homeopath)
  after:
  - 'To save it as a spreadsheet, run `write.csv(homeopath, "homeopath.csv")`.'
---

**SUMMARY:** Randomized placebo-controlled trials of standardized homeopathic medicines across many clinical conditions, recording each trial's main outcome.

**DATA:** `homeopath` in the R package [metaviz](https://rdrr.io/cran/metaviz/man/homeopath.html) (GPL).
