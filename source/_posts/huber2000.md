---
title: 'Huber et al. (2000)'
subtitle: 'Immunostimulation by bacterial components: II. Efficacy studies and meta-analysis of the bacterial extract OM-89'
date: 2000/01/01
authors:
- 'Huber, M'
- 'Krauter, K'
- 'Winkelmann, G'
- 'Bauer, H W'
- 'Rahlfs, V W'
- 'Lauener, P A'
- 'Bleßmann, G S S'
- 'Bessler, W G'
journal: 'International Journal of Immunopharmacology'
paper_url: 'https://doi.org/10.1016/s0192-0561(00)00070-9'
data_url: https://wviechtb.github.io/metadat/reference/dat.huber2000.html
effect_size: 'Probability of superiority'
count: 5
count_type: studies
tags:
- Medicine
- Urology
- Individual Participant Data
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.huber2000", package = "metadat")
    View(dat.huber2000)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.huber2000, "dat.huber2000.csv")`.'
---

**SUMMARY:** Individual data on the number of repeat infections for 601 patients in trials of the bacterial extract OM-89.

**DATA:** `dat.huber2000` in the R package [metadat](https://wviechtb.github.io/metadat/).
