---
title: 'Rutter et al. (2021)'
subtitle: 'A systematic review and meta-analysis of the incidence rate of Takayasu arteritis'
date: 2021/01/01
authors:
- 'Rutter, M'
- 'Bowley, J'
- 'Lanyon, P C'
- 'Grainge, M J'
- 'Pearce, F A'
journal: 'Rheumatology'
paper_url: 'https://doi.org/10.1093/rheumatology/keab406'
data_url: 'https://rdrr.io/cran/metaGLMM/man/rutter2021.html'
effect_size: 'Incidence rate'
count: 11
count_type: studies
tags:
- 'Medicine'
- 'Rheumatology'
- 'Epidemiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaGLMM")
    data("rutter2021", package = "metaGLMM")
    View(rutter2021)
  after:
  - 'To save it as a spreadsheet, run `write.csv(rutter2021, "rutter2021.csv")`.'
---

**SUMMARY:** Studies reporting new cases of Takayasu arteritis, a rare blood vessel disease, per person-year in general populations.

**NOTE:** Events and observation time are given by sex.

**DATA:** `rutter2021` in the R package [metaGLMM](https://rdrr.io/cran/metaGLMM/man/rutter2021.html) (MIT).
