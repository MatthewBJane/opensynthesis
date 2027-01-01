---
title: 'O''Brien et al. (2003)'
subtitle: 'Maternal body mass index and the risk of preeclampsia: A systematic overview'
permalink: o-brien-ray-and-chan-2003/
date: 2003/01/01
authors:
- 'O''Brien, T E'
- 'Ray, J G'
- 'Chan, W-S'
journal: 'Epidemiology'
paper_url: 'https://doi.org/10.1097/00001648-200305000-00020'
data_url: https://wviechtb.github.io/metadat/reference/dat.obrien2003.html
effect_size: 'Risk ratio'
count: 13
count_type: studies
tags:
- Medicine
- Obstetrics
- Epidemiology
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.obrien2003", package = "metadat")
    View(dat.obrien2003)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.obrien2003, "dat.obrien2003.csv")`.'
---

**SUMMARY:** Cohort studies of a mother's body mass index and her risk of preeclampsia, with cases by weight group.

**DATA:** `dat.obrien2003` in the R package [metadat](https://wviechtb.github.io/metadat/).
