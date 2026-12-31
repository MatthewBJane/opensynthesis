---
title: 'Baker et al. (2009)'
subtitle: 'Pharmacologic treatments for chronic obstructive pulmonary disease: A mixed-treatment comparison meta-analysis'
permalink: baker-baker-and-coleman-2009/
date: 2009/01/01
authors:
- 'Baker, W L'
- 'Baker, E L'
- 'Coleman, C I'
journal: 'Pharmacotherapy'
paper_url: 'https://doi.org/10.1592/phco.29.8.891'
data_url: https://wviechtb.github.io/metadat/reference/dat.baker2009.html
effect_size: 'Odds ratio'
count: 39
count_type: studies
tags:
- Medicine
- Pulmonology
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.baker2009", package = "metadat")
    View(dat.baker2009)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.baker2009, "dat.baker2009.csv")`.'
---

**SUMMARY:** Trials of inhaled drug treatments for chronic obstructive pulmonary disease, with the number of patients who had an exacerbation.

**NOTE:** The paper's abstract reports 43 trials. The dataset holds 39 studies.

**DATA:** `dat.baker2009` in the R package [metadat](https://wviechtb.github.io/metadat/).
