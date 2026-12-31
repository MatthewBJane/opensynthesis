---
title: 'MacCann et al. (2020)'
subtitle: 'Emotional intelligence predicts academic performance: A meta-analysis'
date: 2020/01/01
authors:
- 'MacCann, C'
- 'Jiang, Y'
- 'Brown, L E R'
- 'Double, K S'
- 'Bucich, M'
- 'Minbashian, A'
journal: 'Psychological Bulletin'
paper_url: 'https://doi.org/10.1037/bul0000219'
data_url: 'https://rdrr.io/cran/psymetadata/man/maccann2020.html'
effect_size: 'Correlation'
count: 158
count_type: studies
tags:
- 'Psychology'
- 'Emotional Intelligence'
- 'Education'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("maccann2020", package = "psymetadata")
    View(maccann2020)
  after:
  - 'To save it as a spreadsheet, run `write.csv(maccann2020, "maccann2020.csv")`.'
---

**SUMMARY:** Studies of students reporting the association between emotional intelligence and academic performance.

**DATA:** `maccann2020` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/maccann2020.html) (GPL).
