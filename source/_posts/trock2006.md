---
title: 'Trock et al. (2006)'
subtitle: 'Meta-analysis of soy intake and breast cancer risk'
date: 2006/01/01
authors:
- 'Trock, B J'
- 'Hilakivi-Clarke, L'
- 'Clarke, R'
journal: 'JNCI: Journal of the National Cancer Institute'
paper_url: 'https://doi.org/10.1093/jnci/djj102'
data_url: 'https://rdrr.io/cran/EValue/man/soyMeta.html'
effect_size: 'Odds ratio'
count: 18
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
- 'Epidemiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("EValue")
    data("soyMeta", package = "EValue")
    View(soyMeta)
  after:
  - 'To save it as a spreadsheet, run `write.csv(soyMeta, "soyMeta.csv")`.'
---

**SUMMARY:** Case-control and cohort studies comparing breast cancer risk in women with higher and lower soy intake.

**NOTE:** The file has 20 rows from 18 studies and mixes log odds ratios with log relative risks.

**DATA:** `soyMeta` in the R package [EValue](https://rdrr.io/cran/EValue/man/soyMeta.html) (GPL).
