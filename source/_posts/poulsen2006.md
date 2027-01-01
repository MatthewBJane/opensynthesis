---
title: 'Poulsen et al. (2006)'
subtitle: 'Potassium containing toothpastes for dentine hypersensitivity'
date: 2006/01/01
authors:
- 'Poulsen, S'
- 'Errboe, M'
- 'Lescay Mevil, Y'
- 'Glenny, A'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd001476.pub2'
data_url: 'https://rdrr.io/cran/RoBMA/man/Poulsen2006.html'
effect_size: 'Standardized mean difference'
count: 5
count_type: studies
tags:
- 'Medicine'
- 'Dentistry'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("RoBMA")
    data("Poulsen2006", package = "RoBMA")
    View(Poulsen2006)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Poulsen2006, "Poulsen2006.csv")`.'
---

**SUMMARY:** Randomized trials comparing potassium-containing toothpaste with control toothpaste, measuring tactile sensitivity of teeth.

**NOTE:** The dataset covers the tactile outcome only.

**DATA:** `Poulsen2006` in the R package [RoBMA](https://rdrr.io/cran/RoBMA/man/Poulsen2006.html) (GPL).
