---
title: 'Tenenbaum and Leaper (2002)'
subtitle: 'Are parents'' gender schemas related to their children''s gender-related cognitions? A meta-analysis'
date: 2002/01/01
authors:
- 'Tenenbaum, H R'
- 'Leaper, C'
journal: 'Developmental Psychology'
paper_url: 'https://doi.org/10.1037/0012-1649.38.4.615'
data_url: 'https://rdrr.io/cran/metaSEM/man/Tenenbaum02.html'
effect_size: 'Correlation'
count: 43
count_type: studies
tags:
- 'Psychology'
- 'Children'
- 'Child-Parent Relationships'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("Tenenbaum02", package = "metaSEM")
    View(Tenenbaum02)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Tenenbaum02, "Tenenbaum02.csv")`.'
---

**SUMMARY:** Studies correlating parents' gender schemas with their children's gender-related self-concepts, attitudes, interests, and occupational attitudes.

**NOTE:** The file covers 48 samples, which the package documentation calls studies.

**DATA:** `Tenenbaum02` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/Tenenbaum02.html) (GPL).
