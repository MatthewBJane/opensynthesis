---
title: 'López-López et al. (2019)'
subtitle: 'The process and delivery of CBT for depression in adults: A systematic review and network meta-analysis'
date: 2019/01/01
authors:
- 'López-López, J A'
- 'Davies, S R'
- 'Caldwell, D M'
- 'Churchill, R'
- 'Peters, T J'
- 'Tallon, D'
- 'Dawson, S'
- 'Wu, Q'
- 'Li, J'
- 'Taylor, A'
- 'Lewis, G'
- 'Kessler, D S'
- 'Wiles, N'
- 'Welton, N J'
journal: 'Psychological Medicine'
paper_url: 'https://doi.org/10.1017/S003329171900120X'
data_url: https://wviechtb.github.io/metadat/reference/dat.lopez2019.html
effect_size: Standardized mean difference
count: 76
count_type: studies
tags:
- Psychology
- Mental Health
- Depression
- Cognitive Behavioral Therapy
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.lopez2019", package = "metadat")
    View(dat.lopez2019)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.lopez2019, "dat.lopez2019.csv")`.'
---

**SUMMARY:** Trials of face-to-face, multimedia and hybrid cognitive behavioral therapy for adult depression.

**NOTE:** The paper's abstract reports 91 studies. The dataset holds 76 studies.

**DATA:** `dat.lopez2019` in the R package [metadat](https://wviechtb.github.io/metadat/).
