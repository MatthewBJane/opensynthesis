---
title: 'Ursino et al. (2021)'
subtitle: 'Random-effects meta-analysis of phase I dose-finding studies using stochastic process priors'
date: 2021/01/01
authors:
- 'Ursino, M'
- 'Röver, C'
- 'Zohar, S'
- 'Friede, T'
journal: 'The Annals of Applied Statistics'
paper_url: 'https://doi.org/10.1214/20-AOAS1390'
data_url: https://wviechtb.github.io/metadat/reference/dat.ursino2021.html
effect_size: 'Proportion'
count: 13
count_type: studies
tags:
- Medicine
- Oncology
- Dose-Response
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.ursino2021", package = "metadat")
    View(dat.ursino2021)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.ursino2021, "dat.ursino2021.csv")`.'
---

**SUMMARY:** Dose-limiting side effects at each dose in early trials of the cancer drug sorafenib.

**NOTE:** A preprint of the paper lists 14 trials. The count of 13 matches a later paper by the same group.

**DATA:** `dat.ursino2021` in the R package [metadat](https://wviechtb.github.io/metadat/).
