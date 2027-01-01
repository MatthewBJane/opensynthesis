---
title: 'Lytras et al. (2014)'
subtitle: 'Statins and the risk of colorectal cancer: An updated systematic review and meta-analysis of 40 studies'
date: 2014/01/01
authors:
- 'Lytras, T'
- 'Nikolopoulos, G'
- 'Bonovas, S'
journal: 'World Journal of Gastroenterology'
paper_url: 'https://doi.org/10.3748/wjg.v20.i7.1858'
data_url: 'https://rdrr.io/cran/miniMeta/man/example_analyses.html'
effect_size: 'Risk ratio'
count: 40
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
- 'Epidemiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("miniMeta")
    data("example_miniMeta_rct", package = "miniMeta")
    data("example_miniMeta_obs", package = "miniMeta")
    str(example_miniMeta_rct)
    str(example_miniMeta_obs)
  after:
  - '`example_miniMeta_rct` is a list with several parts. Type `example_miniMeta_rct$` and pick one to open it.'
  files:
  - name: 'example_miniMeta_rct'
    about: 'Meta-analysis of the randomized trials'
  - name: 'example_miniMeta_obs'
    about: 'Meta-analysis of the observational studies'
---

**SUMMARY:** Randomized trials, cohort studies and case-control studies of statin use, measuring risk of colorectal cancer.

**NOTE:** The data are two R objects of class miniMeta, one for randomized trials and one for observational studies.

**DATA:** `example_miniMeta_rct` and `example_miniMeta_obs` in the R package [miniMeta](https://rdrr.io/cran/miniMeta/man/example_analyses.html) (GPL).
