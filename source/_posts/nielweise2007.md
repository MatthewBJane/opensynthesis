---
title: 'Niel-Weise et al. (2007)'
subtitle: 'Anti-infective-treated central venous catheters: A systematic review of randomized controlled trials'
permalink: niel-weise-stijnen-and-van-den-broek-2007/
date: 2007/01/01
authors:
- 'Niel-Weise, B S'
- 'Stijnen, T'
- 'van den Broek, P J'
journal: 'Intensive Care Medicine'
paper_url: 'https://doi.org/10.1007/s00134-007-0897-3'
data_url: https://wviechtb.github.io/metadat/reference/dat.nielweise2007.html
effect_size: 'Odds ratio'
count: 18
count_type: studies
tags:
- Medicine
- Infectious Disease
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.nielweise2007", package = "metadat")
    View(dat.nielweise2007)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.nielweise2007, "dat.nielweise2007.csv")`.'
---

**SUMMARY:** Trials of anti-infective versus standard central venous catheters in acute care, with bloodstream infections.

**NOTE:** The review covers 21 trials. The dataset holds the 18 in this comparison.

**DATA:** `dat.nielweise2007` in the R package [metadat](https://wviechtb.github.io/metadat/).
