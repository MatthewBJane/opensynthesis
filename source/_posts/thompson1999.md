---
title: 'Thompson and Sharp (1999)'
subtitle: 'Explaining heterogeneity in meta-analysis: A comparison of methods'
date: 1999/01/01
authors:
- 'Thompson, S G'
- 'Sharp, S J'
journal: 'Statistics in Medicine'
paper_url: 'https://doi.org/10.1002/(sici)1097-0258(19991030)18:20%3C2693::aid-sim235%3E3.0.co;2-v'
data_url: https://wviechtb.github.io/metadat/reference/dat.thompson1999.html
effect_size: 'Odds ratio'
count: 28
count_type: studies
tags:
- Medicine
- Cardiology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.thompson1999", package = "metadat")
    View(dat.thompson1999)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.thompson1999, "dat.thompson1999.csv")`.'
---

**SUMMARY:** Trials of cholesterol lowering, with heart disease events and the size of the cholesterol reduction.

**NOTE:** The paper compares meta-regression methods and uses data adapted from Law et al. (1994).

**DATA:** `dat.thompson1999` in the R package [metadat](https://wviechtb.github.io/metadat/).
