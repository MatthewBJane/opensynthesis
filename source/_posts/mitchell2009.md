---
title: 'Mitchell (2009)'
subtitle: 'A meta-analysis of the accuracy of the mini-mental state examination in the detection of dementia and mild cognitive impairment'
date: 2009/01/01
authors:
- 'Mitchell, A J'
journal: 'Journal of Psychiatric Research'
paper_url: 'https://doi.org/10.1016/j.jpsychires.2008.04.014'
data_url: 'https://rdrr.io/cran/mada/man/mada-data.html'
effect_size: 'Sensitivity and specificity'
count: 33
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Geriatrics'
- 'Neurology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("mada")
    data("Dementia", package = "mada")
    View(Dementia)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Dementia, "Dementia.csv")`.'
---

**SUMMARY:** Diagnostic studies of how accurately the Mini-Mental State Examination detects dementia in clinical, community, and primary care settings.

**NOTE:** The dataset has 33 rows without study names; the paper reports 34 dementia studies.

**DATA:** `Dementia` in the R package [mada](https://rdrr.io/cran/mada/man/mada-data.html) (GPL).
