---
title: 'Andrews et al. (2021)'
subtitle: 'Examining the effects of household chaos on child executive functions: A meta-analysis'
date: 2021/01/01
authors:
- 'Andrews, K'
- 'Atkinson, L'
- 'Harris, M'
- 'Gonzalez, A'
journal: 'Psychological Bulletin'
paper_url: 'https://doi.org/10.1037/bul0000311'
data_url: 'https://rdrr.io/cran/RoBMA/man/Andrews2021.html'
effect_size: 'Correlation'
count: 35
count_type: studies
tags:
- 'Psychology'
- 'Children'
- 'Executive Functions'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("RoBMA")
    data("Andrews2021", package = "RoBMA")
    View(Andrews2021)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Andrews2021, "Andrews2021.csv")`.'
---

**SUMMARY:** Studies relating household disorganization and instability to executive functions in children.

**NOTE:** The file has 39 rows, 3 of them without effect size values.

**DATA:** `Andrews2021` in the R package [RoBMA](https://rdrr.io/cran/RoBMA/man/Andrews2021.html) (GPL).
