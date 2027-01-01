---
title: 'Lawlor and Hopker (2001)'
subtitle: 'The effectiveness of exercise as an intervention in the management of depression: Systematic review and meta-regression analysis of randomised controlled trials'
date: 2001/01/01
authors:
- 'Lawlor, D A'
- 'Hopker, S W'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.322.7289.763'
data_url: 'https://rdrr.io/cran/metaplus/man/exercise.html'
effect_size: 'Standardized mean difference'
count: 10
count_type: studies
tags:
- 'Medicine'
- 'Depression'
- 'Sport'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaplus")
    data("exercise", package = "metaplus")
    View(exercise)
  after:
  - 'To save it as a spreadsheet, run `write.csv(exercise, "exercise.csv")`.'
---

**SUMMARY:** Randomized trials of exercise as a treatment for depression, measuring depressive symptoms.

**NOTE:** The data were taken from a reanalysis by Higgins and Thompson (2004, 10.1002/sim.1752).

**DATA:** `exercise` in the R package [metaplus](https://rdrr.io/cran/metaplus/man/exercise.html) (GPL).
