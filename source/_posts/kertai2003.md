---
title: 'Kertai et al. (2003)'
subtitle: 'A meta-analysis comparing the prognostic accuracy of six diagnostic tests for predicting perioperative cardiac risk in patients undergoing major vascular surgery'
date: 2003/01/01
authors:
- 'Kertai, M D'
- 'Boersma, E'
- 'Bax, J J'
- 'Heijenbrok-Kal, M H'
- 'Hunink, M G M'
- 'L''talien, G J'
- 'Roelandt, J R T C'
- 'van Urk, H'
- 'Poldermans, D'
journal: 'Heart'
paper_url: 'https://doi.org/10.1136/heart.89.11.1327'
data_url: 'https://rdrr.io/cran/metamisc/man/Kertai.html'
effect_size: 'Sensitivity and specificity'
count: 7
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Cardiology'
- 'Surgery'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metamisc")
    data("Kertai", package = "metamisc")
    View(Kertai)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Kertai, "Kertai.csv")`.'
---

**SUMMARY:** Studies of how well exercise electrocardiography before major vascular surgery predicts cardiac events around the operation.

**NOTE:** Covers only exercise electrocardiography, one of six tests in the paper; the file has no study names.

**DATA:** `Kertai` in the R package [metamisc](https://rdrr.io/cran/metamisc/man/Kertai.html) (GPL).
