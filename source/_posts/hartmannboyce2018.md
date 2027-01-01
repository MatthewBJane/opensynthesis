---
title: 'Hartmann-Boyce et al. (2018)'
subtitle: 'Nicotine replacement therapy versus control for smoking cessation'
permalink: hartmann‐boyce-et-al-2018/
date: 2018/01/01
authors:
- 'Hartmann-Boyce, J'
- 'Chepkin, S C'
- 'Ye, W'
- 'Bullen, C'
- 'Lancaster, T'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD000146.pub5'
data_url: https://wviechtb.github.io/metadat/reference/dat.hartmannboyce2018.html
effect_size: 'Risk ratio'
count: 133
count_type: studies
tags:
- Medicine
- Smoking
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.hartmannboyce2018", package = "metadat")
    View(dat.hartmannboyce2018)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.hartmannboyce2018, "dat.hartmannboyce2018.csv")`.'
---

**SUMMARY:** Trials of nicotine replacement therapy for quitting smoking, with abstinence at six months or later.

**DATA:** `dat.hartmannboyce2018` in the R package [metadat](https://wviechtb.github.io/metadat/).
