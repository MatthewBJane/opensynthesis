---
title: 'Hannum et al. (2020)'
subtitle: 'Objective sensory testing methods reveal a higher prevalence of olfactory loss in COVID-19 positive patients compared to subjective methods: A systematic review and meta-analysis'
date: 2020/01/01
authors:
- 'Hannum, M E'
- 'Ramirez, V A'
- 'Lipson, S J'
- 'Herriman, R D'
- 'Toskala, A K'
- 'Lin, C'
- 'Joseph, P V'
- 'Reed, D R'
journal: 'Chemical Senses'
paper_url: 'https://doi.org/10.1093/chemse/bjaa064'
data_url: https://wviechtb.github.io/metadat/reference/dat.hannum2020.html
effect_size: 'Proportion'
count: 35
count_type: studies
tags:
- Medicine
- COVID-19
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.hannum2020", package = "metadat")
    View(dat.hannum2020)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.hannum2020, "dat.hannum2020.csv")`.'
---

**SUMMARY:** How many people with COVID-19 lose their sense of smell, measured by direct testing or by self-report.

**NOTE:** The paper's abstract reports 34 articles. The dataset holds 35 studies.

**DATA:** `dat.hannum2020` in the R package [metadat](https://wviechtb.github.io/metadat/).
