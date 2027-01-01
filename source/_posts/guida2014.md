---
title: 'Guida et al. (2014)'
subtitle: 'Performance of the European System for Cardiac Operative Risk Evaluation II: A meta-analysis of 22 studies involving 145,592 cardiac surgery procedures'
date: 2014/01/01
authors:
- 'Guida, P'
- 'Mastro, F'
- 'Scrascia, G'
- 'Whitlock, R'
- 'Paparella, D'
journal: 'The Journal of Thoracic and Cardiovascular Surgery'
paper_url: 'https://doi.org/10.1016/j.jtcvs.2014.07.039'
data_url: 'https://rdrr.io/cran/metamisc/man/EuroSCORE.html'
effect_size: 'Area under the ROC curve'
count: 22
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
- 'Surgery'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metamisc")
    data("EuroSCORE", package = "metamisc")
    View(EuroSCORE)
  after:
  - 'To save it as a spreadsheet, run `write.csv(EuroSCORE, "EuroSCORE.csv")`.'
---

**SUMMARY:** Validation studies of the EuroSCORE II risk model, measuring how well it predicts death after cardiac surgery.

**NOTE:** The data also hold observed and expected mortality, the paper's second metric. The file has 23 rows: the original development study and 22 validations.

**DATA:** `EuroSCORE` in the R package [metamisc](https://rdrr.io/cran/metamisc/man/EuroSCORE.html) (GPL).
