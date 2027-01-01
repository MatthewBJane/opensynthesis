---
title: 'Norton et al. (2013)'
subtitle: 'The Hospital Anxiety and Depression Scale: A meta confirmatory factor analysis'
date: 2013/01/01
authors:
- 'Norton, S'
- 'Cosco, T'
- 'Doyle, F'
- 'Done, J'
- 'Sacker, A'
journal: 'Journal of Psychosomatic Research'
paper_url: 'https://doi.org/10.1016/j.jpsychores.2012.10.010'
data_url: 'https://rdrr.io/cran/metaSEM/man/Norton13.html'
effect_size: 'Correlation'
count: 28
count_type: studies
tags:
- 'Psychology'
- 'Mental Health'
- 'Depression'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("Norton13", package = "metaSEM")
    str(Norton13)
  after:
  - '`Norton13` is a list with several parts. Type `Norton13$` and pick one to open it.'
---

**SUMMARY:** Samples that completed the Hospital Anxiety and Depression Scale, with correlations among its 14 items.

**NOTE:** Each study is a 14 by 14 correlation matrix, not a single effect size.

**DATA:** `Norton13` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/Norton13.html) (GPL).
