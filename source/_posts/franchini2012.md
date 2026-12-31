---
title: 'Franchini et al. (2012)'
subtitle: 'Accounting for correlation in network meta-analysis with multi-arm trials'
date: 2012/01/01
authors:
- 'Franchini, A J'
- 'Dias, S'
- 'Ades, A E'
- 'Jansen, J P'
- 'Welton, N J'
journal: 'Research Synthesis Methods'
paper_url: 'https://doi.org/10.1002/jrsm.1049'
data_url: https://wviechtb.github.io/metadat/reference/dat.franchini2012.html
effect_size: 'Mean difference'
count: 7
count_type: studies
tags:
- Medicine
- Neurology
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.franchini2012", package = "metadat")
    View(dat.franchini2012)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.franchini2012, "dat.franchini2012.csv")`.'
---

**SUMMARY:** Trials of four dopamine agonists and placebo for reducing off-time in advanced Parkinson's disease.

**NOTE:** The paper is about methods for multi-arm trials and uses these data as an example.

**DATA:** `dat.franchini2012` in the R package [metadat](https://wviechtb.github.io/metadat/).
