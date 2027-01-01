---
title: 'Butters et al. (2010)'
subtitle: 'Addition of drug/s to a chemotherapy regimen for metastatic breast cancer'
date: 2010/01/01
authors:
- 'Butters, D J'
- 'Ghersi, D'
- 'Wilcken, N'
- 'Kirk, S J'
- 'Mallon, P T'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd003368.pub3'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.butters.html'
effect_size: 'Odds ratio'
count: 16
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.butters", package = "altmeta")
    View(dat.butters)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.butters, "dat.butters.csv")`.'
---

**SUMMARY:** Randomized trials adding one or more drugs to a chemotherapy regimen in women with metastatic breast cancer, with overall tumor response.

**NOTE:** The dataset covers overall tumor response only; the review also pooled hazard ratios for survival.

**DATA:** `dat.butters` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.butters.html) (GPL).
