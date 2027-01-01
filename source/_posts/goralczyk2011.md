---
title: 'Goralczyk et al. (2011)'
subtitle: 'Interleukin 2 receptor antagonists for liver transplant recipients: A systematic review and meta-analysis of controlled studies'
date: 2011/01/01
authors:
- 'Goralczyk, A D'
- 'Hauke, N'
- 'Bari, N'
- 'Tsui, T Y'
- 'Lorf, T'
- 'Obed, A'
journal: 'Hepatology'
paper_url: 'https://doi.org/10.1002/hep.24385'
data_url: 'https://rdrr.io/cran/bayesmeta/man/GoralczykEtAl2011.html'
effect_size: 'Risk ratio'
count: 19
count_type: studies
tags:
- 'Medicine'
- 'Surgery'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("bayesmeta")
    data("GoralczykEtAl2011", package = "bayesmeta")
    View(GoralczykEtAl2011)
  after:
  - 'To save it as a spreadsheet, run `write.csv(GoralczykEtAl2011, "GoralczykEtAl2011.csv")`.'
---

**SUMMARY:** Controlled studies of adult liver transplant recipients with or without interleukin-2 receptor antagonists, measuring acute rejection, steroid-resistant rejection and death.

**NOTE:** The dataset has event counts per group for 19 studies, while the paper's abstract reports 18.

**DATA:** `GoralczykEtAl2011` in the R package [bayesmeta](https://rdrr.io/cran/bayesmeta/man/GoralczykEtAl2011.html) (GPL).
