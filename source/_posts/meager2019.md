---
title: 'Meager (2019)'
subtitle: 'Understanding the average impact of microcredit expansions: A Bayesian hierarchical analysis of seven randomized experiments'
date: 2019/01/01
authors:
- 'Meager, R'
journal: 'American Economic Journal: Applied Economics'
paper_url: 'https://doi.org/10.1257/app.20170299'
data_url: 'https://rdrr.io/cran/baggr/man/microcredit.html'
effect_size: 'Mean difference'
count: 7
count_type: studies
tags:
- 'Economics'
- 'Individual Participant Data'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    url <- "https://cran.r-project.org/src/contrib/Archive/baggr/baggr_0.8.2.tar.gz"
    download.file(url, "baggr.tar.gz", mode = "wb")
    untar("baggr.tar.gz")
    load("baggr/data/microcredit.rda")
    View(microcredit)
  after:
  - 'CRAN no longer offers `baggr`, so this takes the data from its archive.'
  - 'To save it as a spreadsheet, run `write.csv(microcredit, "microcredit.csv")`.'
---

**SUMMARY:** Randomized trials of expanding access to microcredit, measuring household business outcomes and consumption spending.

**NOTE:** Individual-level data; outcomes are in 2009 US dollars (PPP) per two weeks.

**DATA:** `microcredit` in the R package [baggr](https://rdrr.io/cran/baggr/man/microcredit.html) (GPL).
