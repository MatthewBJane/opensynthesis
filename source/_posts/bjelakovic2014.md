---
title: 'Bjelakovic et al. (2014)'
subtitle: 'Vitamin D supplementation for prevention of mortality in adults'
date: 2014/01/01
authors:
- 'Bjelakovic, G'
- 'Gluud, L L'
- 'Nikolova, D'
- 'Whitfield, K'
- 'Wetterslev, J'
- 'Simonetti, R G'
- 'Bjelakovic, M'
- 'Gluud, C'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd007470.pub3'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.bjelakovic.html'
effect_size: 'Odds ratio'
count: 53
count_type: studies
tags:
- 'Medicine'
- 'Geriatrics'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.bjelakovic", package = "altmeta")
    View(dat.bjelakovic)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bjelakovic, "dat.bjelakovic.csv")`.'
---

**SUMMARY:** Randomized trials comparing vitamin D supplementation with placebo or no intervention in adults, with the number of deaths.

**NOTE:** The dataset stores log odds ratios and has 53 studies; the review reports risk ratios from 56 trials.

**DATA:** `dat.bjelakovic` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.bjelakovic.html) (GPL).
