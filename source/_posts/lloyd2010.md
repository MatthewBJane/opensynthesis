---
title: 'Lloyd et al. (2010)'
subtitle: 'The effectiveness of anti-TNF-alpha therapies when used sequentially in rheumatoid arthritis patients: A systematic review and meta-analysis'
date: 2010/01/01
authors:
- 'Lloyd, S'
- 'Bujkiewicz, S'
- 'Wailoo, A J'
- 'Sutton, A J'
- 'Scott, D'
journal: 'Rheumatology'
paper_url: 'https://doi.org/10.1093/rheumatology/keq169'
data_url: https://wviechtb.github.io/metadat/reference/dat.lloyd2010.html
effect_size: Mean difference
count: 16
count_type: studies
tags:
- Medicine
- Rheumatology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.lloyd2010", package = "metadat")
    View(dat.lloyd2010)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.lloyd2010, "dat.lloyd2010.csv")`.'
---

**SUMMARY:** Improvement in disease activity and disability among people with rheumatoid arthritis who switch to another anti-TNF drug.

**NOTE:** The paper's abstract reports 20 studies. The dataset holds 16 studies.

**DATA:** `dat.lloyd2010` in the R package [metadat](https://wviechtb.github.io/metadat/).
