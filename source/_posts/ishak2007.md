---
title: 'Ishak et al. (2007)'
subtitle: 'Meta-analysis of longitudinal studies'
date: 2007/01/01
authors:
- 'Ishak, K J'
- 'Platt, R W'
- 'Joseph, L'
- 'Hanley, J A'
- 'Caro, J J'
journal: 'Clinical Trials'
paper_url: 'https://doi.org/10.1177/1740774507083567'
data_url: https://wviechtb.github.io/metadat/reference/dat.ishak2007.html
effect_size: 'Mean difference'
count: 46
count_type: studies
tags:
- Medicine
- Neurology
- Longitudinal
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.ishak2007", package = "metadat")
    View(dat.ishak2007)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.ishak2007, "dat.ishak2007.csv")`.'
---

**SUMMARY:** Changes in motor symptoms after deep-brain stimulation for Parkinson's disease, at up to four time points.

**NOTE:** The abstract counts 82 effect estimates from these studies.

**DATA:** `dat.ishak2007` in the R package [metadat](https://wviechtb.github.io/metadat/).
