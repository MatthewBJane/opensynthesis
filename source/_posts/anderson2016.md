---
title: 'Anderson et al. (2016)'
subtitle: 'Exercise-based cardiac rehabilitation for coronary heart disease: Cochrane systematic review and meta-analysis'
date: 2016/01/01
authors:
- 'Anderson, L'
- 'Oldridge, N'
- 'Thompson, D R'
- 'Zwisler, A D'
- 'Rees, K'
- 'Martin, N'
- 'Taylor, R S'
journal: 'Journal of the American College of Cardiology'
paper_url: 'https://doi.org/10.1016/j.jacc.2015.10.044'
data_url: 'https://rdrr.io/cran/metaviz/man/exrehab.html'
effect_size: 'Risk ratio'
count: 14
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
- 'Sport'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaviz")
    data("exrehab", package = "metaviz")
    View(exrehab)
  after:
  - 'To save it as a spreadsheet, run `write.csv(exrehab, "exrehab.csv")`.'
---

**SUMMARY:** Randomized trials comparing exercise-based cardiac rehabilitation with usual care in coronary heart disease, recording hospital admissions.

**NOTE:** The dataset covers only the hospital admission outcome.

**DATA:** `exrehab` in the R package [metaviz](https://rdrr.io/cran/metaviz/man/exrehab.html) (GPL).
