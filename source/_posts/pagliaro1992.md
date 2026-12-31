---
title: 'Pagliaro et al. (1992)'
subtitle: 'Prevention of first bleeding in cirrhosis: A meta-analysis of randomized trials of nonsurgical treatment'
date: 1992/01/01
authors:
- 'Pagliaro, L'
- 'D''Amico, G'
- 'Sörensen, T I A'
- 'Lebrec, D'
- 'Burroughs, A K'
- 'Morabito, A'
- 'Tiné, F'
- 'Politi, F'
- 'Traina, M'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/0003-4819-117-1-59'
data_url: https://wviechtb.github.io/metadat/reference/dat.pagliaro1992.html
effect_size: 'Odds ratio'
count: 26
count_type: studies
tags:
- Medicine
- Gastroenterology
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.pagliaro1992", package = "metadat")
    View(dat.pagliaro1992)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.pagliaro1992, "dat.pagliaro1992.csv")`.'
---

**SUMMARY:** Trials of beta-blockers and sclerotherapy for preventing a first bleed in people with cirrhosis.

**NOTE:** The abstract lists 9 beta-blocker and 19 sclerotherapy trials. Two trials tested both.

**DATA:** `dat.pagliaro1992` in the R package [metadat](https://wviechtb.github.io/metadat/).
