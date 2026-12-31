---
title: 'Konstantopoulos (2011)'
subtitle: 'Fixed effects and variance components estimation in three-level meta-analysis'
date: 2011/01/01
authors:
- 'Konstantopoulos, S'
journal: 'Research Synthesis Methods'
paper_url: 'https://doi.org/10.1002/jrsm.35'
data_url: https://wviechtb.github.io/metadat/reference/dat.konstantopoulos2011.html
effect_size: 'Standardized mean difference'
count: 56
count_type: studies
tags:
- Education
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.konstantopoulos2011", package = "metadat")
    View(dat.konstantopoulos2011)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.konstantopoulos2011, "dat.konstantopoulos2011.csv")`.'
---

**SUMMARY:** Effects of modified school calendars, with shorter and more frequent breaks, on student achievement. Schools are nested in districts.

**NOTE:** The paper is about three-level models and uses data from Cooper et al. (2003).

**DATA:** `dat.konstantopoulos2011` in the R package [metadat](https://wviechtb.github.io/metadat/).
