---
title: 'Damen et al. (2019)'
subtitle: 'Performance of the Framingham risk models and pooled cohort equations for predicting 10-year risk of cardiovascular disease: A systematic review and meta-analysis'
date: 2019/01/01
authors:
- 'Damen, J A'
- 'Pajouheshnia, R'
- 'Heus, P'
- 'Moons, K G M'
- 'Reitsma, J B'
- 'Scholten, R J P M'
- 'Hooft, L'
- 'Debray, T P A'
journal: 'BMC Medicine'
paper_url: 'https://doi.org/10.1186/s12916-019-1340-7'
data_url: 'https://rdrr.io/cran/metamisc/man/Framingham.html'
effect_size: 'Area under the ROC curve'
count: 17
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
- 'Epidemiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metamisc")
    data("Framingham", package = "metamisc")
    View(Framingham)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Framingham, "Framingham.csv")`.'
---

**SUMMARY:** Validation studies of cardiovascular risk models in general populations, measuring discrimination and calibration of predicted 10-year risk.

**NOTE:** The paper includes 38 studies. The dataset covers the Framingham Wilson model in men only, with 24 rows from 17 studies, one of them the original development study. The paper's other main metric is the observed to expected ratio, also in the data.

**DATA:** `Framingham` in the R package [metamisc](https://rdrr.io/cran/metamisc/man/Framingham.html) (GPL).
