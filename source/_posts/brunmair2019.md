---
title: 'Brunmair and Richter (2019)'
subtitle: 'Similarity matters: A meta-analysis of interleaved learning and its moderators'
date: 2019/01/01
authors:
- 'Brunmair, M'
- 'Richter, T'
journal: 'Psychological Bulletin'
paper_url: 'https://doi.org/10.1037/bul0000209'
data_url: 'https://rdrr.io/cran/metaselection/man/interleaved_learning.html'
effect_size: 'Standardized mean difference'
count: 59
count_type: studies
tags:
- 'Psychology'
- 'Education'
- 'Memory'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaselection")
    data("interleaved_learning", package = "metaselection")
    View(interleaved_learning)
  after:
  - 'To save it as a spreadsheet, run `write.csv(interleaved_learning, "interleaved_learning.csv")`.'
---

**SUMMARY:** Experiments comparing interleaved with blocked presentation of learning material, measuring inductive learning.

**NOTE:** The file has 238 rows from 59 studies.

**DATA:** `interleaved_learning` in the R package [metaselection](https://rdrr.io/cran/metaselection/man/interleaved_learning.html) (GPL).
