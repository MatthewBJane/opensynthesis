---
title: 'Bonett (2010)'
subtitle: 'Varying coefficient meta-analytic methods for alpha reliability'
date: 2010/01/01
authors:
- 'Bonett, D G'
journal: 'Psychological Methods'
paper_url: 'https://doi.org/10.1037/a0020142'
data_url: https://wviechtb.github.io/metadat/reference/dat.bonett2010.html
effect_size: 'Cronbach''s alpha'
count: 9
count_type: studies
tags:
- Psychology
- Mental Health
- Reliability Generalization
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.bonett2010", package = "metadat")
    View(dat.bonett2010)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bonett2010, "dat.bonett2010.csv")`.'
---

**SUMMARY:** Reliability of the CES-D depression scale when given to adult children who care for an elderly parent.

**NOTE:** The paper is about methods for reliability coefficients and uses these data as an example.

**DATA:** `dat.bonett2010` in the R package [metadat](https://wviechtb.github.io/metadat/).
