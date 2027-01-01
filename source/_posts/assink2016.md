---
title: 'Assink and Wibbelink (2016)'
subtitle: 'Fitting three-level meta-analytic models in R: A step-by-step tutorial'
date: 2016/01/01
authors:
- 'Assink, M'
- 'Wibbelink, C J M'
journal: 'The Quantitative Methods for Psychology'
paper_url: 'https://doi.org/10.20982/tqmp.12.3.p154'
data_url: https://wviechtb.github.io/metadat/reference/dat.assink2016.html
effect_size: 'Standardized mean difference'
count: 17
count_type: studies
tags:
- Criminology
- Mental Health
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.assink2016", package = "metadat")
    View(dat.assink2016)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.assink2016, "dat.assink2016.csv")`.'
---

**SUMMARY:** Differences in reoffending between young offenders with and without a mental health disorder. There are 100 effect sizes nested in 17 studies.

**NOTE:** The paper is a tutorial on three-level models that uses these data as its example.

**DATA:** `dat.assink2016` in the R package [metadat](https://wviechtb.github.io/metadat/).
