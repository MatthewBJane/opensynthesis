---
title: 'O''Connor et al. (2016)'
subtitle: 'A mixed treatment meta-analysis of antibiotic treatment options for bovine respiratory disease – An update'
date: 2016/01/01
authors:
- 'O''Connor, A M'
- 'Yuan, C'
- 'Cullen, J N'
- 'Coetzee, J F'
- 'da Silva, N'
- 'Wang, C'
journal: 'Preventive Veterinary Medicine'
paper_url: 'https://doi.org/10.1016/j.prevetmed.2016.07.003'
data_url: 'https://rdrr.io/cran/OssaNMA/man/BRDdat.html'
effect_size: 'Odds ratio'
count: 98
count_type: studies
tags:
- 'Agriculture'
- 'Network Meta-Analysis'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("OssaNMA")
    data("BRDdat", package = "OssaNMA")
    View(BRDdat)
  after:
  - 'To save it as a spreadsheet, run `write.csv(BRDdat, "BRDdat.csv")`.'
---

**SUMMARY:** Trials comparing antibiotics for bovine respiratory disease in feedlot cattle, recording whether animals needed retreatment.

**NOTE:** The dataset holds log odds ratios; the paper reports results as risk ratios.

**DATA:** `BRDdat` in the R package [OssaNMA](https://rdrr.io/cran/OssaNMA/man/BRDdat.html) (GPL).
