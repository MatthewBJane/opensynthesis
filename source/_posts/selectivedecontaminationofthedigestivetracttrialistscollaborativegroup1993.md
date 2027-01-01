---
title: 'Selective Decontamination of the Digestive Tract Trialists'' Collaborative Group (1993)'
subtitle: 'Meta-analysis of randomised controlled trials of selective decontamination of the digestive tract'
date: 1993/01/01
authors:
- 'Selective Decontamination of the Digestive Tract Trialists'' Collaborative Group'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.307.6903.525'
data_url: 'https://rdrr.io/cran/bspmma/man/ddtm.s.html'
effect_size: 'Odds ratio'
count: 14
count_type: studies
tags:
- 'Medicine'
- 'Intensive Care'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    url <- "https://cran.r-project.org/src/contrib/Archive/bspmma/bspmma_0.1-2.tar.gz"
    download.file(url, "bspmma.tar.gz", mode = "wb")
    untar("bspmma.tar.gz")
    load("bspmma/data/ddtm.s.rda")
    View(ddtm.s)
  after:
  - 'CRAN no longer offers `bspmma`, so this takes the data from its archive.'
  - 'To save it as a spreadsheet, run `write.csv(ddtm.s, "ddtm.s.csv")`.'
---

**SUMMARY:** Randomized trials of antibiotics to prevent infection in intensive care patients, recording deaths in treatment and control groups.

**NOTE:** The dataset holds 14 of the paper's 22 trials, without trial names.

**DATA:** `ddtm.s` in the R package [bspmma](https://rdrr.io/cran/bspmma/man/ddtm.s.html) (GPL).
