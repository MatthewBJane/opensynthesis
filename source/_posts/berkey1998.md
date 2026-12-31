---
title: 'Berkey et al. (1998)'
subtitle: 'Meta-analysis of multiple outcomes by regression with random effects'
date: 1998/01/01
authors:
- 'Berkey, C S'
- 'Hoaglin, D C'
- 'Antczak-Bouckoms, A'
- 'Mosteller, F'
- 'Colditz, G A'
journal: 'Statistics in Medicine'
paper_url: 'https://doi.org/10.1002/(sici)1097-0258(19981130)17:22%3C2537::aid-sim953%3E3.0.co;2-c'
data_url: https://wviechtb.github.io/metadat/reference/dat.berkey1998.html
effect_size: 'Mean difference'
count: 5
count_type: studies
tags:
- Medicine
- Dentistry
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.berkey1998", package = "metadat")
    View(dat.berkey1998)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.berkey1998, "dat.berkey1998.csv")`.'
---

**SUMMARY:** Trials of surgical versus non-surgical treatment for periodontal disease, with two correlated outcomes per trial.

**NOTE:** The paper is about methods for multiple outcomes and uses these data as its example.

**DATA:** `dat.berkey1998` in the R package [metadat](https://wviechtb.github.io/metadat/).
