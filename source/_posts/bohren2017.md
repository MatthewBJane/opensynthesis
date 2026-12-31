---
title: 'Bohren et al. (2017)'
subtitle: 'Continuous support for women during childbirth'
date: 2017/01/01
authors:
- 'Bohren, M A'
- 'Hofmeyr, G J'
- 'Sakala, C'
- 'Fukuzawa, R K'
- 'Cuthbert, A'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd003766.pub6'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.bohren.html'
effect_size: 'Odds ratio'
count: 21
count_type: studies
tags:
- 'Medicine'
- 'Obstetrics'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.bohren", package = "altmeta")
    View(dat.bohren)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bohren, "dat.bohren.csv")`.'
---

**SUMMARY:** Randomized trials comparing continuous one-to-one support during labor with usual care, measuring spontaneous vaginal birth.

**NOTE:** The review itself reports risk ratios; the dataset gives counts and log odds ratios.

**DATA:** `dat.bohren` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.bohren.html) (GPL).
