---
title: 'Batson et al. (2016)'
subtitle: 'Exploratory network meta regression analysis of stroke prevention in atrial fibrillation fails to identify any interactions with treatment effect'
date: 2016/01/01
authors:
- 'Batson, S'
- 'Sutton, A'
- 'Abrams, K'
journal: 'PLOS ONE'
paper_url: 'https://doi.org/10.1371/journal.pone.0161864'
data_url: 'https://rdrr.io/cran/nmaINLA/man/Strokedat.html'
effect_size: 'Odds ratio'
count: 19
count_type: studies
tags:
- 'Medicine'
- 'Network Meta-Analysis'
- 'Cardiology'
- 'Neurology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("nmaINLA")
    data("Strokedat", package = "nmaINLA")
    View(Strokedat)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Strokedat, "Strokedat.csv")`.'
---

**SUMMARY:** Randomized trials of anticoagulant and antiplatelet treatments in people with atrial fibrillation, recording ischemic strokes and study-level covariates.

**DATA:** `Strokedat` in the R package [nmaINLA](https://rdrr.io/cran/nmaINLA/man/Strokedat.html) (GPL).
