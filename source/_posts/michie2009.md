---
title: 'Michie et al. (2009)'
subtitle: 'Effective techniques in healthy eating and physical activity interventions: A meta-regression'
date: 2009/01/01
authors:
- 'Michie, S'
- 'Abraham, C'
- 'Whittington, C'
- 'McAteer, J'
- 'Gupta, S'
journal: 'Health Psychology'
paper_url: 'https://doi.org/10.1037/a0016136'
data_url: 'https://rdrr.io/cran/metacart/man/dat.BCT2009.html'
effect_size: 'Standardized mean difference'
count: 106
count_type: effect sizes
tags:
- 'Psychology'
- 'Intervention'
- 'Behavior'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metacart")
    data("dat.BCT2009", package = "metacart")
    View(dat.BCT2009)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.BCT2009, "dat.BCT2009.csv")`.'
---

**SUMMARY:** Interventions promoting physical activity or healthy eating in adults, coded for whether they used each of five motivation-enhancing behavior change techniques.

**NOTE:** The dataset includes only interventions that used at least one of the five motivation techniques.

**DATA:** `dat.BCT2009` in the R package [metacart](https://rdrr.io/cran/metacart/man/dat.BCT2009.html) (GPL).
