---
title: 'Demir et al. (2024)'
subtitle: 'A reliability generalization meta-analysis of the Mother-to-Infant Bonding Scale'
permalink: demir-et-al-2022/
date: 2024/01/01
authors:
- 'Demir, E'
- 'Öz, S'
- 'Aral, N'
- 'Gürsoy, F'
journal: 'Psychological Reports'
paper_url: 'https://doi.org/10.1177/00332941221114413'
data_url: https://wviechtb.github.io/metadat/reference/dat.demir2022.html
effect_size: 'Cronbach''s alpha'
count: 26
count_type: studies
tags:
- Psychology
- Reliability Generalization
- Infants
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.demir2022", package = "metadat")
    View(dat.demir2022)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.demir2022, "dat.demir2022.csv")`.'
---

**SUMMARY:** Reliability of the Mother-to-Infant Bonding Scale, with 33 coefficients from 26 studies.

**DATA:** `dat.demir2022` in the R package [metadat](https://wviechtb.github.io/metadat/).
