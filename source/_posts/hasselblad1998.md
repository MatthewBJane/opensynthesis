---
title: 'Hasselblad (1998)'
subtitle: 'Meta-analysis of multitreatment studies'
date: 1998/01/01
authors:
- 'Hasselblad, V'
journal: 'Medical Decision Making'
paper_url: 'https://doi.org/10.1177/0272989X9801800110'
data_url: https://wviechtb.github.io/metadat/reference/dat.hasselblad1998.html
effect_size: 'Odds ratio'
count: 24
count_type: studies
tags:
- Medicine
- Smoking
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.hasselblad1998", package = "metadat")
    View(dat.hasselblad1998)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.hasselblad1998, "dat.hasselblad1998.csv")`.'
---

**SUMMARY:** Studies comparing self-help, individual counseling, group counseling and no contact for quitting smoking.

**NOTE:** The paper is about methods for comparing several treatments and uses these data as an example.

**DATA:** `dat.hasselblad1998` in the R package [metadat](https://wviechtb.github.io/metadat/).
