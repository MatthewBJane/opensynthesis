---
title: 'McCall and Carriger (1993)'
subtitle: 'A meta-analysis of infant habituation and recognition memory performance as predictors of later IQ'
date: 1993/01/01
authors:
- 'McCall, R B'
- 'Carriger, M S'
journal: 'Child Development'
paper_url: 'https://doi.org/10.2307/1131437'
data_url: 'https://rdrr.io/cran/puniform/man/data.mccall93.html'
effect_size: 'Correlation'
count: 12
count_type: studies
tags:
- 'Psychology'
- 'Infants'
- 'Intelligence'
- 'Memory'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("puniform")
    data("data.mccall93", package = "puniform")
    View(data.mccall93)
  after:
  - 'To save it as a spreadsheet, run `write.csv(data.mccall93, "data.mccall93.csv")`.'
---

**SUMMARY:** Studies correlating infants' habituation to a stimulus in the first year of life with their later IQ.

**NOTE:** The dataset has only correlations and sample sizes, without study names.

**DATA:** `data.mccall93` in the R package [puniform](https://rdrr.io/cran/puniform/man/data.mccall93.html) (GPL).
