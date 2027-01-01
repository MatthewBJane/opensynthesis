---
title: 'Bassler et al. (2004)'
subtitle: 'Ketotifen alone or as additional medication for long-term control of asthma and wheeze in children'
date: 2004/01/01
authors:
- 'Bassler, D'
- 'Mitra, A A D'
- 'Ducharme, F M'
- 'Forster, J'
- 'Schwarzer, G'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD001384.pub2'
data_url: https://wviechtb.github.io/metadat/reference/dat.bassler2004.html
effect_size: 'Risk ratio'
count: 10
count_type: studies
tags:
- Medicine
- Pulmonology
- Children
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.bassler2004", package = "metadat")
    View(dat.bassler2004)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bassler2004, "dat.bassler2004.csv")`.'
---

**SUMMARY:** Trials of ketotifen for long-term control of asthma and wheeze in children, using physicians' overall judgment of efficacy.

**NOTE:** The paper's abstract reports 26 studies. The dataset holds 10 studies.

**DATA:** `dat.bassler2004` in the R package [metadat](https://wviechtb.github.io/metadat/).
