---
title: 'Carless et al. (2011)'
subtitle: 'Platelet-rich-plasmapheresis for minimising peri-operative allogeneic blood transfusion'
date: 2011/01/01
authors:
- 'Carless, P A'
- 'Rubens, F D'
- 'Anthony, D M'
- 'O''Connell, D'
- 'Henry, D A'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd004172.pub2'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.carless.html'
effect_size: 'Odds ratio'
count: 20
count_type: studies
tags:
- 'Medicine'
- 'Surgery'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.carless", package = "altmeta")
    View(dat.carless)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.carless, "dat.carless.csv")`.'
---

**SUMMARY:** Randomized trials of platelet-rich plasmapheresis in surgery patients, measuring how many received a donor red blood cell transfusion.

**NOTE:** The review itself reports risk ratios; the dataset gives counts and log odds ratios.

**DATA:** `dat.carless` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.carless.html) (GPL).
