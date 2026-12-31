---
title: 'McDaniel et al. (1994)'
subtitle: 'The validity of employment interviews: A comprehensive review and meta-analysis'
date: 1994/01/01
authors:
- 'McDaniel, M A'
- 'Whetzel, D L'
- 'Schmidt, F L'
- 'Maurer, S D'
journal: 'Journal of Applied Psychology'
paper_url: 'https://doi.org/10.1037/0021-9010.79.4.599'
data_url: https://wviechtb.github.io/metadat/reference/dat.mcdaniel1994.html
effect_size: 'Correlation'
count: 160
count_type: effect sizes
tags:
- Psychology
- Industrial/Organizational
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.mcdaniel1994", package = "metadat")
    View(dat.mcdaniel1994)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.mcdaniel1994, "dat.mcdaniel1994.csv")`.'
---

**SUMMARY:** Correlations between employment interview ratings and later job performance, with the type and structure of the interview.

**NOTE:** The paper's abstract reports 245 validity coefficients. The dataset holds 160 effect sizes.

**DATA:** `dat.mcdaniel1994` in the R package [metadat](https://wviechtb.github.io/metadat/).
