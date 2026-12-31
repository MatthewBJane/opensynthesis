---
title: 'Kearon et al. (1998)'
subtitle: 'Noninvasive diagnosis of deep venous thrombosis'
date: 1998/01/01
authors:
- 'Kearon, C'
- 'Julian, J A'
- 'Newman, T E'
- 'Ginsberg, J S'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/0003-4819-128-8-199804150-00011'
data_url: https://wviechtb.github.io/metadat/reference/dat.kearon1998.html
effect_size: 'Sensitivity and specificity'
count: 34
count_type: effect sizes
tags:
- Medicine
- Diagnostic Accuracy
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.kearon1998", package = "metadat")
    View(dat.kearon1998)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.kearon1998, "dat.kearon1998.csv")`.'
---

**SUMMARY:** Accuracy of ultrasound for diagnosing deep venous thrombosis in patients with and without symptoms.

**DATA:** `dat.kearon1998` in the R package [metadat](https://wviechtb.github.io/metadat/).
