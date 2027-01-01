---
title: 'Sousa-Pinto et al. (2021)'
subtitle: 'Accuracy of penicillin allergy diagnostic tests: A systematic review and meta-analysis'
date: 2021/01/01
authors:
- 'Sousa-Pinto, B'
- 'Tarrio, I'
- 'Blumenthal, K G'
- 'Araújo, L'
- 'Azevedo, L F'
- 'Delgado, L'
- 'Fonseca, J A'
journal: 'Journal of Allergy and Clinical Immunology'
paper_url: 'https://doi.org/10.1016/j.jaci.2020.04.058'
data_url: 'https://rdrr.io/cran/mada/man/mada-data.html'
effect_size: 'Sensitivity and specificity'
count: 10
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("mada")
    data("skin_tests", package = "mada")
    View(skin_tests)
  after:
  - 'To save it as a spreadsheet, run `write.csv(skin_tests, "skin_tests.csv")`.'
---

**SUMMARY:** Diagnostic studies comparing skin tests with drug challenge results in patients reporting a penicillin allergy.

**NOTE:** The dataset has 10 rows, without study names, and covers skin tests only. The paper's skin test analysis has 20 studies.

**DATA:** `skin_tests` in the R package [mada](https://rdrr.io/cran/mada/man/mada-data.html) (GPL).
