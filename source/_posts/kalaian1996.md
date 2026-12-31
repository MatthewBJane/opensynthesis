---
title: 'Kalaian and Raudenbush (1996)'
subtitle: 'A multivariate mixed linear model for meta-analysis'
date: 1996/01/01
authors:
- 'Kalaian, H A'
- 'Raudenbush, S W'
journal: 'Psychological Methods'
paper_url: 'https://doi.org/10.1037/1082-989X.1.3.227'
data_url: https://wviechtb.github.io/metadat/reference/dat.kalaian1996.html
effect_size: 'Standardized mean difference'
count: 67
count_type: effect sizes
tags:
- Education
- Testing
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.kalaian1996", package = "metadat")
    View(dat.kalaian1996)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.kalaian1996, "dat.kalaian1996.csv")`.'
---

**SUMMARY:** Effects of coaching on verbal and math SAT scores.

**NOTE:** The paper is about multivariate methods and uses these data as its example.

**DATA:** `dat.kalaian1996` in the R package [metadat](https://wviechtb.github.io/metadat/).
