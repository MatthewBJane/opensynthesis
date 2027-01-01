---
title: 'Kucirka et al. (2020)'
subtitle: 'Variation in false-negative rate of reverse transcriptase polymerase chain reaction-based SARS-CoV-2 tests by time since exposure'
date: 2020/01/01
authors:
- 'Kucirka, L M'
- 'Lauer, S A'
- 'Laeyendecker, O'
- 'Boon, D'
- 'Lessler, J'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/m20-1495'
data_url: 'https://rdrr.io/cran/jarbes/man/fnrpcr.html'
effect_size: 'Proportion'
count: 7
count_type: studies
tags:
- 'Medicine'
- 'COVID-19'
- 'Diagnostic Accuracy'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("fnrpcr", package = "jarbes")
    View(fnrpcr)
  after:
  - 'To save it as a spreadsheet, run `write.csv(fnrpcr, "fnrpcr.csv")`.'
---

**SUMMARY:** Studies of people with SARS-CoV-2 infection giving the share of RT-PCR tests positive by day since symptom onset.

**NOTE:** The file has 409 rows by study, test, and day. It adds one study to the 7 pooled in the paper.

**DATA:** `fnrpcr` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/fnrpcr.html) (GPL).
