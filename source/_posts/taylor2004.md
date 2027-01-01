---
title: 'Taylor et al. (2004)'
subtitle: 'Inositol for depressive disorders'
date: 2004/01/01
authors:
- 'Taylor, M J'
- 'Wilder, H'
- 'Bhagwagar, Z'
- 'Geddes, J'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd004049.pub2'
data_url: 'https://rdrr.io/cran/rnmamod/man/pma.taylor2004.html'
effect_size: 'Standardized mean difference'
count: 4
count_type: studies
tags:
- 'Medicine'
- 'Depression'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("rnmamod")
    data("pma.taylor2004", package = "rnmamod")
    View(pma.taylor2004)
  after:
  - 'To save it as a spreadsheet, run `write.csv(pma.taylor2004, "pma.taylor2004.csv")`.'
---

**SUMMARY:** Randomized trials comparing inositol with placebo in people with a depressive episode, with scores on the Hamilton Depression Rating Scale.

**DATA:** `pma.taylor2004` in the R package [rnmamod](https://rdrr.io/cran/rnmamod/man/pma.taylor2004.html) (GPL).
