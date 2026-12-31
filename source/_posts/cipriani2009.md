---
title: 'Cipriani et al. (2009)'
subtitle: 'Comparative efficacy and acceptability of 12 new-generation antidepressants: A multiple-treatments meta-analysis'
date: 2009/01/01
authors:
- 'Cipriani, A'
- 'Furukawa, T A'
- 'Salanti, G'
- 'Geddes, J R'
- 'Higgins, J P'
- 'Churchill, R'
- 'Watanabe, N'
- 'Nakagawa, A'
- 'Omori, I M'
- 'McGuire, H'
- 'Tansella, M'
- 'Barbui, C'
journal: 'The Lancet'
paper_url: 'https://doi.org/10.1016/s0140-6736(09)60046-5'
data_url: 'https://rdrr.io/cran/gemtc/man/depression.html'
effect_size: 'Odds ratio'
count: 111
count_type: studies
tags:
- 'Medicine'
- 'Depression'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("gemtc")
    data("depression", package = "gemtc")
    str(depression)
  after:
  - '`depression` is a list with several parts. Type `depression$` and pick one to open it.'
---

**SUMMARY:** Randomized trials comparing 12 antidepressants in adults with major depression, with treatment response.

**NOTE:** The dataset covers treatment response only; it has 224 rows, one per trial arm.

**DATA:** `depression` in the R package [gemtc](https://rdrr.io/cran/gemtc/man/depression.html) (GPL).
