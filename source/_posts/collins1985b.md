---
title: 'Collins et al. (1985)'
subtitle: 'Overview of randomised trials of diuretics in pregnancy'
permalink: collins-yusuf-and-peto-1985/
date: 1985/01/01
authors:
- 'Collins, R'
- 'Yusuf, S'
- 'Peto, R'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.290.6461.17'
data_url: https://wviechtb.github.io/metadat/reference/dat.collins1985b.html
effect_size: 'Odds ratio'
count: 9
count_type: studies
tags:
- Medicine
- Obstetrics
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.collins1985b", package = "metadat")
    View(dat.collins1985b)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.collins1985b, "dat.collins1985b.csv")`.'
---

**SUMMARY:** Randomized trials of diuretics in pregnancy, covering pre-eclampsia, stillbirth and newborn deaths.

**NOTE:** The paper found at least 11 trials but had reliable data for only 9, and the dataset holds those 9.

**DATA:** `dat.collins1985b` in the R package [metadat](https://wviechtb.github.io/metadat/).
