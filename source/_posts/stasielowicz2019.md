---
title: 'Stasielowicz (2019)'
subtitle: 'Goal orientation and performance adaptation: A meta-analysis'
date: 2019/01/01
authors:
- 'Stasielowicz, L'
journal: 'Journal of Research in Personality'
paper_url: 'https://doi.org/10.1016/j.jrp.2019.103847'
data_url: 'https://rdrr.io/cran/psymetadata/man/stasielowicz2019a.html'
effect_size: 'Correlation'
count: 35
count_type: studies
tags:
- 'Psychology'
- 'Performance Adaptation'
- 'Motivation'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("stasielowicz2019a", package = "psymetadata")
    View(stasielowicz2019a)
  after:
  - 'To save it as a spreadsheet, run `write.csv(stasielowicz2019a, "stasielowicz2019a.csv")`.'
---

**SUMMARY:** Studies correlating learning goal orientation with how well people adapt their performance to change.

**NOTE:** This dataset covers learning goal orientation; performance goal orientation is in the companion dataset stasielowicz2019b.

**DATA:** `stasielowicz2019a` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/stasielowicz2019a.html) (GPL).
