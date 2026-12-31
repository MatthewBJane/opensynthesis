---
title: 'Pietschnig et al. (2010)'
subtitle: 'Mozart effect–Shmozart effect: A meta-analysis'
date: 2010/01/01
authors:
- 'Pietschnig, J'
- 'Voracek, M'
- 'Formann, A K'
journal: 'Intelligence'
paper_url: 'https://doi.org/10.1016/j.intell.2010.03.001'
data_url: 'https://rdrr.io/cran/metaviz/man/mozart.html'
effect_size: 'Standardized mean difference'
count: 38
count_type: studies
tags:
- 'Psychology'
- 'Music'
- 'Cognitive'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaviz")
    data("mozart", package = "metaviz")
    View(mozart)
  after:
  - 'To save it as a spreadsheet, run `write.csv(mozart, "mozart.csv")`.'
---

**SUMMARY:** Studies comparing spatial task performance after hearing a Mozart sonata with performance after a non-musical stimulus or none.

**NOTE:** The dataset covers only comparisons with a non-musical stimulus or no stimulus.

**DATA:** `mozart` in the R package [metaviz](https://rdrr.io/cran/metaviz/man/mozart.html) (GPL).
