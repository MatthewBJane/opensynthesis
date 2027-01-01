---
title: 'Moore et al. (1998)'
subtitle: 'Quantitative systematic review of topically applied non-steroidal anti-inflammatory drugs'
date: 1998/01/01
authors:
- 'Moore, R A'
- 'Tramèr, M R'
- 'Carroll, D'
- 'Wiffen, P J'
- 'McQuay, H J'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.316.7128.333'
data_url: https://wviechtb.github.io/metadat/reference/dat.moore1998.html
effect_size: 'Risk ratio'
count: 37
count_type: studies
tags:
- Medicine
- Pain
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.moore1998", package = "metadat")
    View(dat.moore1998)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.moore1998, "dat.moore1998.csv")`.'
---

**SUMMARY:** Placebo-controlled trials of topical anti-inflammatory drugs for acute pain, with successful pain relief.

**NOTE:** The paper's abstract reports 86 trials. The dataset holds 37 studies.

**DATA:** `dat.moore1998` in the R package [metadat](https://wviechtb.github.io/metadat/).
