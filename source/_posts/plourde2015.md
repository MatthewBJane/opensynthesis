---
title: 'Plourde et al. (2015)'
subtitle: 'Radiation exposure in relation to the arterial access site used for diagnostic coronary angiography and percutaneous coronary intervention: A systematic review and meta-analysis'
date: 2015/01/01
authors:
- 'Plourde, G'
- 'Pancholy, S B'
- 'Nolan, J'
- 'Jolly, S'
- 'Rao, S V'
- 'Amhed, I'
- 'Bangalore, S'
- 'Patel, T'
- 'Dahm, J B'
- 'Bertrand, O F'
journal: 'The Lancet'
paper_url: 'https://doi.org/10.1016/s0140-6736(15)00305-0'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.plourde.html'
effect_size: 'Mean difference'
count: 19
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.plourde", package = "altmeta")
    View(dat.plourde)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.plourde, "dat.plourde.csv")`.'
---

**SUMMARY:** Randomized trials comparing radial and femoral artery access for percutaneous coronary intervention, measuring fluoroscopy time.

**NOTE:** The dataset covers fluoroscopy time only.

**DATA:** `dat.plourde` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.plourde.html) (GPL).
