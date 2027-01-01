---
title: 'Hróbjartsson and Gøtzsche (2010)'
subtitle: 'Placebo interventions for all clinical conditions'
date: 2010/01/01
authors:
- 'Hróbjartsson, A'
- 'Gøtzsche, P C'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd003974.pub3'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.ha.html'
effect_size: 'Standardized mean difference'
count: 109
count_type: studies
tags:
- 'Medicine'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.ha", package = "altmeta")
    View(dat.ha)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.ha, "dat.ha.csv")`.'
---

**SUMMARY:** Randomized trials comparing placebo with no treatment across clinical conditions, with patient-reported outcomes.

**NOTE:** The dataset covers patient-reported continuous outcomes only.

**DATA:** `dat.ha` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.ha.html) (GPL).
