---
title: 'Hetrick et al. (2012)'
subtitle: 'Newer generation antidepressants for depressive disorders in children and adolescents'
date: 2012/01/01
authors:
- 'Hetrick, S E'
- 'McKenzie, J E'
- 'Cox, G R'
- 'Simmons, M B'
- 'Merry, S N'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd004851.pub3'
data_url: 'https://rdrr.io/cran/rnmamod/man/pma.hetrick2012.html'
effect_size: 'Risk ratio'
count: 4
count_type: studies
tags:
- 'Medicine'
- 'Depression'
- 'Children'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("rnmamod")
    data("pma.hetrick2012", package = "rnmamod")
    View(pma.hetrick2012)
  after:
  - 'To save it as a spreadsheet, run `write.csv(pma.hetrick2012, "pma.hetrick2012.csv")`.'
---

**SUMMARY:** Randomized trials comparing paroxetine with placebo in children and adolescents with depressive disorders, with counts of remission or response.

**NOTE:** The dataset covers only the 4 paroxetine trials of the 19 in the review.

**DATA:** `pma.hetrick2012` in the R package [rnmamod](https://rdrr.io/cran/rnmamod/man/pma.hetrick2012.html) (GPL).
