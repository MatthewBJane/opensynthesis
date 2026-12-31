---
title: 'Mathieu et al. (2015)'
subtitle: 'Modeling reciprocal team cohesion–performance relationships, as impacted by shared leadership and members'' competence'
date: 2015/01/01
authors:
- 'Mathieu, J E'
- 'Kukenberger, M R'
- 'D''Innocenzo, L'
- 'Reilly, G'
journal: 'Journal of Applied Psychology'
paper_url: 'https://doi.org/10.1037/a0038898'
data_url: 'https://rdrr.io/cran/metaSEM/man/Mathieu15.html'
effect_size: 'Correlation'
count: 17
count_type: studies
tags:
- 'Psychology'
- 'Industrial/Organizational'
- 'Longitudinal'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("Mathieu15", package = "metaSEM")
    str(Mathieu15)
  after:
  - '`Mathieu15` is a list with several parts. Type `Mathieu15$` and pick one to open it.'
---

**SUMMARY:** Panel studies of work and student teams, measuring correlations between team cohesion and team performance at two time points.

**NOTE:** The data are correlation matrices from the paper's Table 1; the paper also reports a separate primary study of student teams.

**DATA:** `Mathieu15` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/Mathieu15.html) (GPL).
