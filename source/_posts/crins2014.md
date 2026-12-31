---
title: 'Crins et al. (2014)'
subtitle: 'Interleukin-2 receptor antagonists for pediatric liver transplant recipients: A systematic review and meta-analysis of controlled studies'
date: 2014/01/01
authors:
- 'Crins, N D'
- 'Röver, C'
- 'Goralczyk, A D'
- 'Friede, T'
journal: 'Pediatric Transplantation'
paper_url: 'https://doi.org/10.1111/petr.12362'
data_url: 'https://rdrr.io/cran/bayesmeta/man/CrinsEtAl2014.html'
effect_size: 'Risk ratio'
count: 6
count_type: studies
tags:
- 'Medicine'
- 'Surgery'
- 'Children'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("bayesmeta")
    data("CrinsEtAl2014", package = "bayesmeta")
    View(CrinsEtAl2014)
  after:
  - 'To save it as a spreadsheet, run `write.csv(CrinsEtAl2014, "CrinsEtAl2014.csv")`.'
---

**SUMMARY:** Controlled studies of pediatric liver transplant recipients with or without interleukin-2 receptor antagonists, measuring rejection, graft loss, death and adverse reactions.

**NOTE:** The dataset has event counts per group, not effect sizes; graft loss is not included.

**DATA:** `CrinsEtAl2014` in the R package [bayesmeta](https://rdrr.io/cran/bayesmeta/man/CrinsEtAl2014.html) (GPL).
