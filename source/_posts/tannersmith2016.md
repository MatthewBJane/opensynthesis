---
title: 'Tanner-Smith et al. (2016)'
subtitle: 'Handling complex meta-analytic data structures using robust variance estimates: A tutorial in R'
permalink: tanner-smith-tipton-and-polanin-2016/
date: 2016/01/01
authors:
- 'Tanner-Smith, E E'
- 'Tipton, E'
- 'Polanin, J R'
journal: 'Journal of Developmental and Life-Course Criminology'
paper_url: 'https://doi.org/10.1007/s40865-016-0026-5'
data_url: https://wviechtb.github.io/metadat/reference/dat.tannersmith2016.html
effect_size: 'Correlation'
count: 113
count_type: effect sizes
tags:
- Criminology
- Education
- Longitudinal
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.tannersmith2016", package = "metadat")
    View(dat.tannersmith2016)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.tannersmith2016, "dat.tannersmith2016.csv")`.'
---

**SUMMARY:** Relationship between school motivation and later delinquent or criminal behavior.

**NOTE:** The paper is a tutorial on robust variance estimation that uses these data as its example. It describes 17 samples from 6 longitudinal studies.

**DATA:** `dat.tannersmith2016` in the R package [metadat](https://wviechtb.github.io/metadat/).
