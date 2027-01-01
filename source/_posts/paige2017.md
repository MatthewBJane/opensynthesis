---
title: 'Paige et al. (2017)'
subtitle: 'Association of spinal manipulative therapy with clinical benefit and harm for acute low back pain: Systematic review and meta-analysis'
date: 2017/01/01
authors:
- 'Paige, N M'
- 'Miake-Lye, I M'
- 'Booth, M S'
- 'Beroes, J M'
- 'Mardian, A S'
- 'Dougherty, P'
- 'Branson, R'
- 'Tang, B'
- 'Morton, S C'
- 'Shekelle, P G'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.2017.3086'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.paige.html'
effect_size: 'Standardized mean difference'
count: 6
count_type: studies
tags:
- 'Medicine'
- 'Pain'
- 'Alternative Medicine'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.paige", package = "altmeta")
    View(dat.paige)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.paige, "dat.paige.csv")`.'
---

**SUMMARY:** Randomized trials comparing spinal manipulation with treatments other than sham in adults with acute low back pain.

**NOTE:** The dataset covers one subset of the trials; the documentation does not name the outcome.

**DATA:** `dat.paige` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.paige.html) (GPL).
