---
title: 'Bourassa et al. (1996)'
subtitle: 'Handedness and eye-dominance: A meta-analysis of their relationship'
permalink: bourassa-mcmanus-and-bryden-1996/
date: 1996/01/01
authors:
- 'Bourassa, D C'
- 'McManus, I C'
- 'Bryden, M P'
journal: 'Laterality'
paper_url: 'https://doi.org/10.1080/713754206'
data_url: https://wviechtb.github.io/metadat/reference/dat.bourassa1996.html
effect_size: 'Odds ratio'
count: 47
count_type: studies
tags:
- Psychology
- Laterality
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.bourassa1996", package = "metadat")
    View(dat.bourassa1996)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bourassa1996, "dat.bourassa1996.csv")`.'
---

**SUMMARY:** Associations between handedness and eye-dominance.

**NOTE:** The abstract counts 54 populations, which come from these 47 studies.

**DATA:** `dat.bourassa1996` in the R package [metadat](https://wviechtb.github.io/metadat/).
