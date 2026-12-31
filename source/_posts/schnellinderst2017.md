---
title: 'Schnell-Inderst et al. (2017)'
subtitle: 'A bias-adjusted evidence synthesis of RCT and observational data: The case of total hip replacement'
date: 2017/01/01
authors:
- 'Schnell-Inderst, P'
- 'Iglesias, C P'
- 'Arvandi, M'
- 'Ciani, O'
- 'Matteucci Gothe, R'
- 'Peters, J'
- 'Blom, A W'
- 'Taylor, R S'
- 'Siebert, U'
journal: 'Health Economics'
paper_url: 'https://doi.org/10.1002/hec.3474'
data_url: 'https://rdrr.io/cran/jarbes/man/hips.html'
effect_size: 'Risk ratio'
count: 15
count_type: studies
tags:
- 'Medicine'
- 'Surgery'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("hips", package = "jarbes")
    View(hips)
  after:
  - 'To save it as a spreadsheet, run `write.csv(hips, "hips.csv")`.'
---

**SUMMARY:** Randomized and observational studies comparing the risk of revision surgery after cemented and uncemented total hip replacement.

**DATA:** `hips` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/hips.html) (GPL).
