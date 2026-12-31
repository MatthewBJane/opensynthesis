---
title: 'Wheaton et al. (2023)'
subtitle: 'Using Bayesian evidence synthesis methods to incorporate real-world evidence in surrogate endpoint evaluation'
date: 2023/01/01
authors:
- 'Wheaton, L'
- 'Papanikos, A'
- 'Thomas, A'
- 'Bujkiewicz, S'
journal: 'Medical Decision Making'
paper_url: 'https://doi.org/10.1177/0272989x231162852'
data_url: 'https://rdrr.io/cran/jarbes/man/colon_cancer.html'
effect_size: 'Hazard ratio'
count: 13
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("colon_cancer", package = "jarbes")
    View(colon_cancer)
  after:
  - 'To save it as a spreadsheet, run `write.csv(colon_cancer, "colon_cancer.csv")`.'
---

**SUMMARY:** Trials and observational studies comparing antiangiogenic treatments with chemotherapy in metastatic colorectal cancer, measuring progression-free and overall survival.

**NOTE:** The count combines 7 randomized trials, 4 comparative observational studies and 2 matched single-arm comparisons; effects are log hazard ratios.

**DATA:** `colon_cancer` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/colon_cancer.html) (GPL).
