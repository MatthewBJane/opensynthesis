---
title: 'Harrison et al. (2015)'
subtitle: 'Informant Questionnaire on Cognitive Decline in the Elderly (IQCODE) for the diagnosis of dementia within a secondary care setting'
date: 2015/01/01
authors:
- 'Harrison, J K'
- 'Fearon, P'
- 'Noel-Storr, A H'
- 'McShane, R'
- 'Stott, D J'
- 'Quinn, T J'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd010772.pub2'
data_url: 'https://rdrr.io/cran/dtametaTMB/man/dementia.html'
effect_size: 'Sensitivity and specificity'
count: 13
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
    install.packages("dtametaTMB")
    data("dementia", package = "dtametaTMB")
    View(dementia)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dementia, "dementia.csv")`.'
---

**SUMMARY:** Studies of how accurately a questionnaire completed by a relative or other informant detects dementia in hospital and specialist care.

**NOTE:** A newer version of this review was published in 2021 (10.1002/14651858.CD010772.pub3).

**DATA:** `dementia` in the R package [dtametaTMB](https://rdrr.io/cran/dtametaTMB/man/dementia.html) (GPL).
