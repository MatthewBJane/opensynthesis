---
title: 'Fearon et al. (2012)'
subtitle: 'Services for reducing duration of hospital care for acute stroke patients'
date: 2012/01/01
authors:
- 'Fearon, P'
- 'Langhorne, P'
- 'Early Supported Discharge Trialists'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd000443.pub3'
data_url: 'https://rdrr.io/cran/RTSA/man/eds.html'
effect_size: 'Mean difference'
count: 9
count_type: studies
tags:
- 'Medicine'
- 'Neurology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("RTSA")
    data("eds", package = "RTSA")
    View(eds)
  after:
  - 'To save it as a spreadsheet, run `write.csv(eds, "eds.csv")`.'
---

**SUMMARY:** Randomized trials comparing early supported discharge with conventional care in people hospitalized for stroke, with length of initial hospital stay.

**NOTE:** The dataset covers length of hospital stay only. The review has a newer version.

**DATA:** `eds` in the R package [RTSA](https://rdrr.io/cran/RTSA/man/eds.html) (GPL).
