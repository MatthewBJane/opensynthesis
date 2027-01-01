---
title: 'Johnides et al. (2025)'
subtitle: 'Secondary benefits of family member participation in treatments for childhood disorders: A multilevel meta-analytic review'
date: 2025/01/01
authors:
- 'Johnides, B D'
- 'Borduin, C M'
- 'Sheerin, K M'
- 'Kuppens, S'
journal: 'Psychological Bulletin'
paper_url: 'https://doi.org/10.1037/bul0000462'
data_url: 'https://rdrr.io/cran/RoBMA/man/Johnides2025.html'
effect_size: 'Standardized mean difference'
count: 128
count_type: studies
tags:
- 'Psychology'
- 'Children'
- 'Mental Health'
- 'Intervention'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("RoBMA")
    data("Johnides2025", package = "RoBMA")
    View(Johnides2025)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Johnides2025, "Johnides2025.csv")`.'
---

**SUMMARY:** Studies of family-based treatments for childhood disorders, measuring mental health benefits for participating caregivers and siblings.

**NOTE:** The dataset has study labels, effect sizes and standard errors only, no moderators.

**DATA:** `Johnides2025` in the R package [RoBMA](https://rdrr.io/cran/RoBMA/man/Johnides2025.html) (GPL).
