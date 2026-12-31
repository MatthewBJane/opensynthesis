---
title: 'Whiting et al. (2015)'
subtitle: 'Cannabinoids for medical use: A systematic review and meta-analysis'
date: 2015/01/01
authors:
- 'Whiting, P F'
- 'Wolff, R F'
- 'Deshpande, S'
- 'Di Nisio, M'
- 'Duffy, S'
- 'Hernandez, A V'
- 'Keurentjes, J C'
- 'Lang, S'
- 'Misso, K'
- 'Ryder, S'
- 'Schmidlkofer, S'
- 'Westwood, M'
- 'Kleijnen, J'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.2015.6358'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.whiting.html'
effect_size: 'Odds ratio'
count: 29
count_type: studies
tags:
- 'Medicine'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.whiting", package = "altmeta")
    View(dat.whiting)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.whiting, "dat.whiting.csv")`.'
---

**SUMMARY:** Randomized trials of cannabinoids versus placebo, measuring adverse events.

**NOTE:** The dataset covers adverse events only.

**DATA:** `dat.whiting` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.whiting.html) (GPL).
