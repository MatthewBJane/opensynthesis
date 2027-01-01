---
title: 'Hooper et al. (2000)'
subtitle: 'Reduced or modified dietary fat for preventing cardiovascular disease'
date: 2000/01/01
authors:
- 'Hooper, L'
- 'Summerbell, C D'
- 'Higgins, J P T'
- 'Thompson, R L'
- 'Clements, G'
- 'Capps, N'
- 'Davey Smith, G'
- 'Riemersma, R'
- 'Ebrahim, S'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd002137'
data_url: 'https://rdrr.io/cran/pcnetmeta/man/dietaryfat.html'
effect_size: 'Rate ratio'
count: 27
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
- 'Epidemiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("pcnetmeta")
    data("dietaryfat", package = "pcnetmeta")
    View(dietaryfat)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dietaryfat, "dietaryfat.csv")`.'
---

**SUMMARY:** Randomized trials of reduced or modified fat diets, with deaths and person-years in each group.

**NOTE:** The dataset covers total mortality in 10 of the 27 studies.

**DATA:** `dietaryfat` in the R package [pcnetmeta](https://rdrr.io/cran/pcnetmeta/man/dietaryfat.html) (GPL).
