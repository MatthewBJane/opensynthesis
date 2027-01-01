---
title: 'Baskerville et al. (2012)'
subtitle: 'Systematic review and meta-analysis of practice facilitation within primary care settings'
permalink: baskerville-liddy-and-hogg-2012/
date: 2012/01/01
authors:
- 'Baskerville, N B'
- 'Liddy, C'
- 'Hogg, W'
journal: 'Annals of Family Medicine'
paper_url: 'https://doi.org/10.1370/afm.1312'
data_url: https://wviechtb.github.io/metadat/reference/dat.baskerville2012.html
effect_size: 'Standardized mean difference'
count: 23
count_type: studies
tags:
- Medicine
- Primary Care
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.baskerville2012", package = "metadat")
    View(dat.baskerville2012)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.baskerville2012, "dat.baskerville2012.csv")`.'
---

**SUMMARY:** Studies of outside facilitators who help primary care practices adopt evidence-based guidelines.

**DATA:** `dat.baskerville2012` in the R package [metadat](https://wviechtb.github.io/metadat/).
