---
title: 'Yusuf et al. (1985)'
subtitle: 'Beta blockade during and after myocardial infarction: An overview of the randomized trials'
date: 1985/01/01
authors:
- 'Yusuf, S'
- 'Peto, R'
- 'Lewis, J'
- 'Collins, R'
- 'Sleight, P'
journal: 'Progress in Cardiovascular Diseases'
paper_url: 'https://doi.org/10.1016/s0033-0620(85)80003-7'
data_url: https://wviechtb.github.io/metadat/reference/dat.yusuf1985.html
effect_size: 'Odds ratio'
count: 65
count_type: studies
tags:
- Medicine
- Cardiology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.yusuf1985", package = "metadat")
    View(dat.yusuf1985)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.yusuf1985, "dat.yusuf1985.csv")`.'
---

**SUMMARY:** Trials of beta blockers during and after a heart attack, covering deaths and further heart attacks.

**DATA:** `dat.yusuf1985` in the R package [metadat](https://wviechtb.github.io/metadat/).
