---
title: 'Gnambs et al. (2018)'
subtitle: 'The structure of the Rosenberg Self-Esteem Scale: A cross-cultural meta-analysis'
date: 2018/01/01
authors:
- 'Gnambs, T'
- 'Scharl, A'
- 'Schroeders, U'
journal: 'Zeitschrift für Psychologie'
paper_url: 'https://doi.org/10.1027/2151-2604/a000317'
data_url: 'https://rdrr.io/cran/metaSEM/man/Gnambs18.html'
effect_size: 'Correlation'
count: 113
count_type: studies
tags:
- 'Psychology'
- 'Personality'
- 'Testing'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("Gnambs18", package = "metaSEM")
    str(Gnambs18)
  after:
  - '`Gnambs18` is a list with several parts. Type `Gnambs18$` and pick one to open it.'
---

**SUMMARY:** Samples completing the ten-item Rosenberg Self-Esteem Scale across countries, with correlations among the items.

**NOTE:** 36 matrices were reported by the studies; 77 were calculated from reported factor loadings.

**DATA:** `Gnambs18` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/Gnambs18.html) (GPL).
