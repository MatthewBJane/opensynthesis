---
title: 'D''Amico et al. (2009)'
subtitle: 'Antibiotic prophylaxis to reduce respiratory tract infections and mortality in adults receiving intensive care'
date: 2009/01/01
authors:
- 'D''Amico, R'
- 'Pifferi, S'
- 'Torri, V'
- 'Brazzi, L'
- 'Parmelli, E'
- 'Liberati, A'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD000022.pub3'
data_url: https://wviechtb.github.io/metadat/reference/dat.damico2009.html
effect_size: 'Odds ratio'
count: 16
count_type: studies
tags:
- Medicine
- Intensive Care
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.damico2009", package = "metadat")
    View(dat.damico2009)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.damico2009, "dat.damico2009.csv")`.'
---

**SUMMARY:** Trials of topical plus systemic antibiotics for preventing respiratory infections in intensive care.

**NOTE:** The review covers 36 trials. The dataset holds the 16 in this comparison.

**DATA:** `dat.damico2009` in the R package [metadat](https://wviechtb.github.io/metadat/).
