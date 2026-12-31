---
title: 'Bornmann et al. (2007)'
subtitle: 'Gender differences in grant peer review: A meta-analysis'
permalink: bornmann-mutz-and-daniel-2007/
date: 2007/01/01
authors:
- 'Bornmann, L'
- 'Mutz, R'
- 'Daniel, H'
journal: 'Journal of Informetrics'
paper_url: 'https://doi.org/10.1016/j.joi.2007.03.001'
data_url: https://wviechtb.github.io/metadat/reference/dat.bornmann2007.html
effect_size: 'Odds ratio'
count: 21
count_type: studies
tags:
- Sociology
- Research Funding
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.bornmann2007", package = "metadat")
    View(dat.bornmann2007)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bornmann2007, "dat.bornmann2007.csv")`.'
---

**SUMMARY:** Differences between women and men in the chance of being awarded research grants and fellowships.

**DATA:** `dat.bornmann2007` in the R package [metadat](https://wviechtb.github.io/metadat/).
