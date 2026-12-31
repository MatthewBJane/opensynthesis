---
title: 'Korevaar et al. (2015)'
subtitle: 'Diagnostic accuracy of minimally invasive markers for detection of airway eosinophilia in asthma: A systematic review and meta-analysis'
date: 2015/01/01
authors:
- 'Korevaar, D A'
- 'Westerhof, G A'
- 'Wang, J'
- 'Cohen, J F'
- 'Spijker, R'
- 'Sterk, P J'
- 'Bel, E H'
- 'Bossuyt, P M M'
journal: 'The Lancet Respiratory Medicine'
paper_url: 'https://doi.org/10.1016/s2213-2600(15)00050-8'
data_url: 'https://rdrr.io/cran/dmetatools/man/asthma.html'
effect_size: 'Sensitivity and specificity'
count: 12
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Pulmonology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("dmetatools")
    data("asthma", package = "dmetatools")
    View(asthma)
  after:
  - 'To save it as a spreadsheet, run `write.csv(asthma, "asthma.csv")`.'
---

**SUMMARY:** Diagnostic accuracy studies of exhaled nitric oxide for detecting airway eosinophilia in people with asthma, as two-by-two counts.

**NOTE:** The dataset covers only the exhaled nitric oxide studies and has no study names. The paper also pools the area under the ROC curve.

**DATA:** `asthma` in the R package [dmetatools](https://rdrr.io/cran/dmetatools/man/asthma.html) (GPL).
