---
title: 'Schwingshackl et al. (2014)'
subtitle: 'Impact of different training modalities on glycaemic control and blood lipids in patients with type 2 diabetes: A systematic review and network meta-analysis'
date: 2014/01/01
authors:
- 'Schwingshackl, L'
- 'Missbach, B'
- 'Dias, S'
- 'König, J'
- 'Hoffmann, G'
journal: 'Diabetologia'
paper_url: 'https://doi.org/10.1007/s00125-014-3303-z'
data_url: 'https://rdrr.io/cran/rnmamod/man/nma.schwingshackl2014.html'
effect_size: 'Mean difference'
count: 14
count_type: studies
tags:
- 'Medicine'
- 'Diabetes'
- 'Sport'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("rnmamod")
    data("nma.schwingshackl2014", package = "rnmamod")
    View(nma.schwingshackl2014)
  after:
  - 'To save it as a spreadsheet, run `write.csv(nma.schwingshackl2014, "nma.schwingshackl2014.csv")`.'
---

**SUMMARY:** Randomized trials comparing aerobic, resistance and combined training in patients with type 2 diabetes, with change in HbA1c.

**NOTE:** The dataset covers HbA1c only.

**DATA:** `nma.schwingshackl2014` in the R package [rnmamod](https://rdrr.io/cran/rnmamod/man/nma.schwingshackl2014.html) (GPL).
