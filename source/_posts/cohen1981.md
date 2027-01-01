---
title: 'Cohen (1981)'
subtitle: 'Student ratings of instruction and student achievement: A meta-analysis of multisection validity studies'
date: 1981/01/01
authors:
- 'Cohen, P A'
journal: 'Review of Educational Research'
paper_url: 'https://doi.org/10.3102/00346543051003281'
data_url: https://wviechtb.github.io/metadat/reference/dat.cohen1981.html
effect_size: 'Correlation'
count: 20
count_type: effect sizes
tags:
- Education
- Teaching
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.cohen1981", package = "metadat")
    View(dat.cohen1981)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.cohen1981, "dat.cohen1981.csv")`.'
---

**SUMMARY:** Correlations between students' ratings of their instructor and how much students achieved, in courses with several sections.

**NOTE:** The paper's abstract reports 68 multisection courses in 41 studies. The dataset holds 20 effect sizes.

**DATA:** `dat.cohen1981` in the R package [metadat](https://wviechtb.github.io/metadat/).
