---
title: 'Landenberger and Lipsey (2005)'
subtitle: 'The positive effects of cognitive-behavioral programs for offenders: A meta-analysis of factors associated with effective treatment'
date: 2005/01/01
authors:
- 'Landenberger, N A'
- 'Lipsey, M W'
journal: 'Journal of Experimental Criminology'
paper_url: 'https://doi.org/10.1007/s11292-005-3541-7'
data_url: https://wviechtb.github.io/metadat/reference/dat.landenberger2005.html
effect_size: 'Odds ratio'
count: 58
count_type: studies
tags:
- Criminology
- Cognitive Behavioral Therapy
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.landenberger2005", package = "metadat")
    View(dat.landenberger2005)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.landenberger2005, "dat.landenberger2005.csv")`.'
---

**SUMMARY:** Effects of cognitive-behavioral therapy on reoffending among adults and young people, with program and study characteristics.

**DATA:** `dat.landenberger2005` in the R package [metadat](https://wviechtb.github.io/metadat/).
