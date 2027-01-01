---
title: 'Karabis et al. (2013)'
subtitle: 'Comparative efficacy of aclidinium versus glycopyrronium and tiotropium, as maintenance treatment of moderate to severe COPD patients: A systematic review and network meta-analysis'
date: 2013/01/01
authors:
- 'Karabis, A'
- 'Lindner, L'
- 'Mocarski, M'
- 'Huisman, E'
- 'Greening, A'
journal: 'International Journal of Chronic Obstructive Pulmonary Disease'
paper_url: 'https://doi.org/10.2147/copd.s48967'
data_url: 'https://rdrr.io/cran/MBNMAtime/man/copd.html'
effect_size: 'Mean difference'
count: 13
count_type: studies
tags:
- 'Medicine'
- 'Pulmonology'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("MBNMAtime")
    data("copd", package = "MBNMAtime")
    View(copd)
  after:
  - 'To save it as a spreadsheet, run `write.csv(copd, "copd.csv")`.'
---

**SUMMARY:** Randomized trials comparing tiotropium, aclidinium and placebo in moderate to severe chronic obstructive pulmonary disease, with change in lung function over time.

**NOTE:** The dataset covers tiotropium, aclidinium and placebo only, with 80 rows. Standard errors were imputed for three studies and sample sizes for one.

**DATA:** `copd` in the R package [MBNMAtime](https://rdrr.io/cran/MBNMAtime/man/copd.html) (GPL).
