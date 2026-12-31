---
title: 'Knapp et al. (2017)'
subtitle: 'Planning performance in schizophrenia patients: A meta-analysis of the influence of task difficulty and clinical and sociodemographic variables'
date: 2017/01/01
authors:
- 'Knapp, F'
- 'Viechtbauer, W'
- 'Leonhart, R'
- 'Nitschke, K'
- 'Kaller, C P'
journal: 'Psychological Medicine'
paper_url: 'https://doi.org/10.1017/S0033291717000459'
data_url: https://wviechtb.github.io/metadat/reference/dat.knapp2017.html
effect_size: 'Standardized mean difference'
count: 31
count_type: studies
tags:
- Psychology
- Schizophrenia
- Executive Functions
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.knapp2017", package = "metadat")
    View(dat.knapp2017)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.knapp2017, "dat.knapp2017.csv")`.'
---

**SUMMARY:** Differences in planning performance between people with schizophrenia and healthy controls, using tower tasks.

**DATA:** `dat.knapp2017` in the R package [metadat](https://wviechtb.github.io/metadat/).
