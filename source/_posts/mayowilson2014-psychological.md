---
title: 'Mayo-Wilson et al. (2014)'
subtitle: 'Psychological and pharmacological interventions for social anxiety disorder in adults: A systematic review and network meta-analysis'
permalink: mayowilson2014-psychological/
date: 2014/01/01
authors:
- 'Mayo-Wilson, E'
- 'Dias, S'
- 'Mavranezouli, I'
- 'Kew, K'
- 'Clark, D M'
- 'Ades, A E'
- 'Pilling, S'
journal: 'The Lancet Psychiatry'
paper_url: 'https://doi.org/10.1016/s2215-0366(14)70329-3'
data_url: 'https://rdrr.io/cran/multinma/man/social_anxiety.html'
effect_size: 'Standardized mean difference'
count: 101
count_type: studies
tags:
- 'Medicine'
- 'Psychiatry'
- 'Mental Health'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("multinma")
    data("social_anxiety", package = "multinma")
    View(social_anxiety)
  after:
  - 'To save it as a spreadsheet, run `write.csv(social_anxiety, "social_anxiety.csv")`.'
---

**SUMMARY:** Clinical trials of drug, psychological and self-help treatments for adults with social anxiety disorder, measuring social anxiety symptoms.

**DATA:** `social_anxiety` in the R package [multinma](https://rdrr.io/cran/multinma/man/social_anxiety.html) (GPL).
