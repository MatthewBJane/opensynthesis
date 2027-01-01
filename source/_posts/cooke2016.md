---
title: 'Cooke et al. (2016)'
subtitle: 'How well does the theory of planned behaviour predict alcohol consumption? A systematic review and meta-analysis'
date: 2016/01/01
authors:
- 'Cooke, R'
- 'Dahdah, M'
- 'Norman, P'
- 'French, D P'
journal: 'Health Psychology Review'
paper_url: 'https://doi.org/10.1080/17437199.2014.947547'
data_url: 'https://rdrr.io/cran/metaSEM/man/Cooke16.html'
effect_size: 'Correlation'
count: 40
count_type: studies
tags:
- 'Psychology'
- 'Behavior'
- 'Epidemiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("Cooke16", package = "metaSEM")
    str(Cooke16)
  after:
  - '`Cooke16` is a list with several parts. Type `Cooke16$` and pick one to open it.'
---

**SUMMARY:** Studies correlating theory of planned behavior variables (attitudes, norms, perceived control, intentions) with each other and with alcohol consumption.

**NOTE:** The data are correlation matrices; the documentation does not say how many of the 40 studies are included.

**DATA:** `Cooke16` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/Cooke16.html) (GPL).
