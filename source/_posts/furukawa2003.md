---
title: 'Furukawa et al. (2003)'
subtitle: 'Low dosage tricyclic antidepressants for depression'
permalink: furukawa-mcguire-and-barbui-2003/
date: 2003/01/01
authors:
- 'Furukawa, T A'
- 'McGuire, H'
- 'Barbui, C'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD003197'
data_url: https://wviechtb.github.io/metadat/reference/dat.furukawa2003.html
effect_size: 'Standardized mean difference'
count: 17
count_type: studies
tags:
- Medicine
- Psychiatry
- Depression
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.furukawa2003", package = "metadat")
    View(dat.furukawa2003)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.furukawa2003, "dat.furukawa2003.csv")`.'
---

**SUMMARY:** Depression severity at four weeks in trials of low-dose tricyclic antidepressants versus placebo.

**NOTE:** The paper's abstract reports 35 studies comparing low dosage with placebo. The dataset holds 17 studies. The paper's main outcome is a risk ratio for response. The dataset covers the severity scores.

**DATA:** `dat.furukawa2003` in the R package [metadat](https://wviechtb.github.io/metadat/).
