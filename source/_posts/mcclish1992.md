---
title: 'McClish (1992)'
subtitle: 'Combining and comparing area estimates across studies or strata'
date: 1992/01/01
authors:
- 'McClish, D K'
journal: 'Medical Decision Making'
paper_url: 'https://doi.org/10.1177/0272989X9201200405'
data_url: https://wviechtb.github.io/metadat/reference/dat.mcclish1992.html
effect_size: 'Area under the ROC curve'
count: 7
count_type: studies
tags:
- Medicine
- Psychiatry
- Diagnostic Accuracy
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("remotes")
    remotes::install_github("wviechtb/metadat")
    data("dat.mcclish1992", package = "metadat")
    View(dat.mcclish1992)
  after:
  - 'This dataset is only in the newest version of `metadat`, which these lines install.'
  - 'To save it as a spreadsheet, run `write.csv(dat.mcclish1992, "dat.mcclish1992.csv")`.'
---

**SUMMARY:** Accuracy of the dexamethasone suppression test, which is linked to several psychiatric disorders.

**NOTE:** The paper is about methods for comparing diagnostic tests and uses these data as an example.

**DATA:** `dat.mcclish1992` in the R package [metadat](https://wviechtb.github.io/metadat/).
