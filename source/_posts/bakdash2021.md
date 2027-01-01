---
title: 'Bakdash et al. (2021)'
subtitle: 'The validity of situation awareness for performance: A meta-analysis'
date: 2021/01/01
authors:
- 'Bakdash, J Z'
- 'Marusich, L R'
- 'Cox, K R'
- 'Geuss, M N'
- 'Zaroukian, E G'
- 'Morris, K M'
journal: 'Theoretical Issues in Ergonomics Science'
paper_url: 'https://doi.org/10.1080/1463922X.2021.1921310'
data_url: https://wviechtb.github.io/metadat/reference/dat.bakdash2021.html
effect_size: 'Correlation'
count: 678
count_type: effect sizes
tags:
- Psychology
- Human Factors
- Engineering
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.bakdash2021", package = "metadat")
    View(dat.bakdash2021)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bakdash2021, "dat.bakdash2021.csv")`.'
---

**SUMMARY:** Associations between situation awareness and task performance, for example in simulated driving and air traffic control. The effects come from 77 papers.

**NOTE:** A preprint abstract of the paper mentions 241 effects; the count here is the one in the dataset.

**DATA:** `dat.bakdash2021` in the R package [metadat](https://wviechtb.github.io/metadat/).
