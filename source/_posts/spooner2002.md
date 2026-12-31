---
title: 'Spooner et al. (2002)'
subtitle: 'Nedocromil sodium for preventing exercise-induced bronchoconstriction'
permalink: spooner-saunders-and-rowe-2002/
date: 2002/01/01
authors:
- 'Spooner, C'
- 'Saunders, L D'
- 'Rowe, B H'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD001183'
data_url: https://wviechtb.github.io/metadat/reference/dat.spooner2002.html
effect_size: 'Mean difference'
count: 17
count_type: studies
tags:
- Medicine
- Pulmonology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.spooner2002", package = "metadat")
    View(dat.spooner2002)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.spooner2002, "dat.spooner2002.csv")`.'
---

**SUMMARY:** Trials of nedocromil sodium for preventing narrowing of the airways during exercise, in children and adults.

**NOTE:** The paper's abstract reports 20 trials. The dataset holds 17 studies.

**DATA:** `dat.spooner2002` in the R package [metadat](https://wviechtb.github.io/metadat/).
