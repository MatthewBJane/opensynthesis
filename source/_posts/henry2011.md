---
title: 'Henry et al. (2011)'
subtitle: 'Anti-fibrinolytic use for minimising perioperative allogeneic blood transfusion'
date: 2011/01/01
authors:
- 'Henry, D A'
- 'Carless, P A'
- 'Moxey, A J'
- 'O''Connell, D'
- 'Stokes, B J'
- 'Fergusson, D A'
- 'Ker, K'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd001886.pub3'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.henry.html'
effect_size: 'Odds ratio'
count: 26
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
    data("dat.henry", package = "altmeta")
    View(dat.henry)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.henry, "dat.henry.csv")`.'
---

**SUMMARY:** Randomized trials of tranexamic acid versus placebo around surgery, with counts for donor blood transfusion.

**NOTE:** The dataset has only event counts per group. The review reports risk ratios.

**DATA:** `dat.henry` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.henry.html) (GPL).
