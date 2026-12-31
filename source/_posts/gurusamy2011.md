---
title: 'Gurusamy et al. (2011)'
subtitle: 'Methods to decrease blood loss and transfusion requirements for liver transplantation'
date: 2011/01/01
authors:
- 'Gurusamy, K S'
- 'Pissanou, T'
- 'Pikhart, H'
- 'Vaughan, J'
- 'Burroughs, A K'
- 'Davidson, B R'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD009052.pub2'
data_url: https://wviechtb.github.io/metadat/reference/dat.gurusamy2011.html
effect_size: 'Risk ratio'
count: 14
count_type: studies
tags:
- Medicine
- Surgery
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.gurusamy2011", package = "metadat")
    View(dat.gurusamy2011)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.gurusamy2011, "dat.gurusamy2011.csv")`.'
---

**SUMMARY:** Deaths within 60 days in trials of ways to reduce blood loss during liver transplantation.

**NOTE:** The paper's abstract reports 33 trials. The dataset holds 14 studies.

**DATA:** `dat.gurusamy2011` in the R package [metadat](https://wviechtb.github.io/metadat/).
