---
title: 'Greenland and Longnecker (1992)'
subtitle: 'Methods for trend estimation from summarized dose-response data, with applications to meta-analysis'
date: 1992/01/01
authors:
- 'Greenland, S'
- 'Longnecker, M P'
journal: 'American Journal of Epidemiology'
paper_url: 'https://doi.org/10.1093/oxfordjournals.aje.a116237'
data_url: https://wviechtb.github.io/metadat/reference/dat.greenland1992.html
effect_size: 'Risk ratio'
count: 16
count_type: studies
tags:
- Medicine
- Epidemiology
- Oncology
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.greenland1992", package = "metadat")
    View(dat.greenland1992)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.greenland1992, "dat.greenland1992.csv")`.'
---

**SUMMARY:** Case-control studies of alcohol and breast cancer, given as the change in log relative risk for each gram of alcohol per day.

**NOTE:** The paper is about methods for dose-response data and uses these data as its example.

**DATA:** `dat.greenland1992` in the R package [metadat](https://wviechtb.github.io/metadat/).
