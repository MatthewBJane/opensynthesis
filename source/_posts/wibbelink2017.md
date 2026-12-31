---
title: 'Wibbelink et al. (2017)'
subtitle: 'A meta-analysis of the association between mental disorders and juvenile recidivism'
date: 2017/01/01
authors:
- 'Wibbelink, C J M'
- 'Hoeve, M'
- 'Stams, G J J M'
- 'Oort, F J'
journal: 'Aggression and Violent Behavior'
paper_url: 'https://doi.org/10.1016/j.avb.2017.01.005'
data_url: 'https://rdrr.io/cran/psymetadata/man/wibbelink2017.html'
effect_size: 'Standardized mean difference'
count: 17
count_type: studies
tags:
- 'Psychology'
- 'Criminology'
- 'Mental Health'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("wibbelink2017", package = "psymetadata")
    View(wibbelink2017)
  after:
  - 'To save it as a spreadsheet, run `write.csv(wibbelink2017, "wibbelink2017.csv")`.'
---

**SUMMARY:** Studies of juvenile delinquents relating mental disorders to later reoffending.

**NOTE:** Studies are identified by number only.

**DATA:** `wibbelink2017` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/wibbelink2017.html) (GPL).
