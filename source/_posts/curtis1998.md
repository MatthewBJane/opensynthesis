---
title: 'Curtis and Wang (1998)'
subtitle: 'A meta-analysis of elevated CO2 effects on woody plant mass, form, and physiology'
date: 1998/01/01
authors:
- 'Curtis, P S'
- 'Wang, X'
journal: 'Oecologia'
paper_url: 'https://doi.org/10.1007/s004420050381'
data_url: https://wviechtb.github.io/metadat/reference/dat.curtis1998.html
effect_size: 'Log response ratio'
count: 102
count_type: effect sizes
tags:
- Ecology
- Climate Change
- Experimental
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.curtis1998", package = "metadat")
    View(dat.curtis1998)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.curtis1998, "dat.curtis1998.csv")`.'
---

**SUMMARY:** Experiments on how raised carbon dioxide levels change the total mass of woody plants.

**NOTE:** The paper draws on more than 500 reports of several outcomes. The dataset covers total plant mass, from 29 papers.

**DATA:** `dat.curtis1998` in the R package [metadat](https://wviechtb.github.io/metadat/).
