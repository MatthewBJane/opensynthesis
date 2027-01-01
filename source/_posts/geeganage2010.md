---
title: 'Geeganage and Bath (2010)'
subtitle: 'Vasoactive drugs for acute stroke'
date: 2010/01/01
authors:
- 'Geeganage, C'
- 'Bath, P M'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd002839.pub2'
data_url: 'https://rdrr.io/cran/metavcov/man/Geeganage2010.html'
effect_size: 'Mean difference'
count: 17
count_type: studies
tags:
- 'Medicine'
- 'Neurology'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metavcov")
    data("Geeganage2010", package = "metavcov")
    View(Geeganage2010)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Geeganage2010, "Geeganage2010.csv")`.'
---

**SUMMARY:** Randomized trials of drugs expected to change blood pressure soon after stroke, recording blood pressure, death, and death or disability.

**NOTE:** The dataset covers only part of the review, which had data for 43 trials. Blood pressure outcomes are mean differences; death and disability outcomes are odds ratios.

**DATA:** `Geeganage2010` in the R package [metavcov](https://rdrr.io/cran/metavcov/man/Geeganage2010.html) (GPL).
