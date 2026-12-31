---
title: 'Kohli et al. (2018)'
subtitle: 'Xpert MTB/RIF assay for extrapulmonary tuberculosis and rifampicin resistance'
date: 2018/01/01
authors:
- 'Kohli, M'
- 'Schiller, I'
- 'Dendukuri, N'
- 'Dheda, K'
- 'Denkinger, C M'
- 'Schumacher, S G'
- 'Steingart, K R'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd012768.pub2'
data_url: 'https://rdrr.io/cran/DTAplots/man/Xpert.html'
effect_size: 'Sensitivity and specificity'
count: 29
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("DTAplots")
    data("Xpert", package = "DTAplots")
    View(Xpert)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Xpert, "Xpert.csv")`.'
---

**SUMMARY:** Diagnostic studies comparing the Xpert MTB/RIF test on cerebrospinal fluid with culture for detecting tuberculous meningitis.

**NOTE:** The dataset covers only tuberculous meningitis. A newer version of the review was published in 2021.

**DATA:** `Xpert` in the R package [DTAplots](https://rdrr.io/cran/DTAplots/man/Xpert.html) (GPL).
