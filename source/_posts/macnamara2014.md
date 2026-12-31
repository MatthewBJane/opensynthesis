---
title: 'Macnamara et al. (2014)'
subtitle: 'Deliberate practice and performance in music, games, sports, education, and professions: A meta-analysis'
date: 2014/01/01
authors:
- 'Macnamara, B N'
- 'Hambrick, D Z'
- 'Oswald, F L'
journal: 'Psychological Science'
paper_url: 'https://doi.org/10.1177/0956797614535810'
data_url: 'https://rdrr.io/cran/esci/man/data_macnamara_r_ma.html'
effect_size: 'Correlation'
count: 16
count_type: effect sizes
tags:
- 'Psychology'
- 'Music'
- 'Education'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("esci")
    data("data_macnamara_r_ma", package = "esci")
    View(data_macnamara_r_ma)
  after:
  - 'To save it as a spreadsheet, run `write.csv(data_macnamara_r_ma, "data_macnamara_r_ma.csv")`.'
---

**SUMMARY:** Correlations between amount of deliberate practice and level of musical performance.

**NOTE:** Only the 16 main music correlations are included, not the other domains. The paper has a 2018 corrigendum.

**DATA:** `data_macnamara_r_ma` in the R package [esci](https://rdrr.io/cran/esci/man/data_macnamara_r_ma.html) (GPL).
