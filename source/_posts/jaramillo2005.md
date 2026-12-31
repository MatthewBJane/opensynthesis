---
title: 'Jaramillo et al. (2005)'
subtitle: 'A meta-analysis of the relationship between organizational commitment and salesperson job performance: 25 years of research'
date: 2005/01/01
authors:
- 'Jaramillo, F'
- 'Mulki, J P'
- 'Marshall, G W'
journal: 'Journal of Business Research'
paper_url: 'https://doi.org/10.1016/j.jbusres.2003.10.004'
data_url: 'https://rdrr.io/cran/metaSEM/man/Jaramillo05.html'
effect_size: 'Correlation'
count: 61
count_type: effect sizes
tags:
- 'Psychology'
- 'Industrial/Organizational'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("Jaramillo05", package = "metaSEM")
    View(Jaramillo05)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Jaramillo05, "Jaramillo05.csv")`.'
---

**SUMMARY:** Studies of sales and nonsales employees correlating organizational commitment with job performance.

**DATA:** `Jaramillo05` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/Jaramillo05.html) (GPL).
