---
title: 'Steurer et al. (2006)'
subtitle: 'Purine antagonists for chronic lymphocytic leukaemia'
date: 2006/01/01
authors:
- 'Steurer, M'
- 'Pall, G'
- 'Richards, S'
- 'Schwarzer, G'
- 'Bohlius, J'
- 'Greil, R'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd004270.pub2'
data_url: https://wviechtb.github.io/metadat/reference/dat.steurer2006.html
effect_size: 'Hazard ratio'
count: 4
count_type: studies
tags:
- Medicine
- Oncology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.steurer2006", package = "metadat")
    View(dat.steurer2006)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.steurer2006, "dat.steurer2006.csv")`.'
---

**SUMMARY:** Overall survival in trials of purine analogues for chronic lymphocytic leukemia.

**NOTE:** The review covers five trials. Four of them report overall survival.

**DATA:** `dat.steurer2006` in the R package [metadat](https://wviechtb.github.io/metadat/).
