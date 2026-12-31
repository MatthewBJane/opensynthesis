---
title: 'Roorda et al. (2011)'
subtitle: 'The influence of affective teacher–student relationships on students'' school engagement and achievement: A meta-analytic approach'
date: 2011/01/01
authors:
- 'Roorda, D L'
- 'Koomen, H M Y'
- 'Spilt, J L'
- 'Oort, F J'
journal: 'Review of Educational Research'
paper_url: 'https://doi.org/10.3102/0034654311421793'
data_url: 'https://rdrr.io/cran/metaSEM/man/Roorda11.html'
effect_size: 'Correlation'
count: 45
count_type: studies
tags:
- 'Education'
- 'Teaching'
- 'Motivation'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("Roorda11", package = "metaSEM")
    str(Roorda11)
  after:
  - '`Roorda11` is a list with several parts. Type `Roorda11$` and pick one to open it.'
---

**SUMMARY:** Studies correlating positive and negative teacher-student relationships with school engagement and achievement.

**NOTE:** The dataset holds correlation matrices for 45 of the paper's 99 studies.

**DATA:** `Roorda11` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/Roorda11.html) (GPL).
