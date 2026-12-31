---
title: 'Bortnikova et al. (2024)'
subtitle: 'Beauty and professional success: A meta-analysis'
date: 2024/01/01
authors:
- 'Bortnikova, K'
- 'Havranek, T'
- 'Irsova, Z'
journal: 'MetaArXiv'
paper_url: 'https://doi.org/10.31222/osf.io/c7qvn'
data_url: 'https://rdrr.io/cran/RoBMA/man/Havrankova2025.html'
effect_size: 'Percent change'
count: 67
count_type: studies
tags:
- 'Economics'
- 'Labor'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("RoBMA")
    data("Havrankova2025", package = "RoBMA")
    View(Havrankova2025)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Havrankova2025, "Havrankova2025.csv")`.'
---

**SUMMARY:** Studies estimating how perceived beauty relates to earnings or productivity at work.

**NOTE:** The package cites a later version, "Meta-analysis of field studies on beauty and professional success" (2025).

**DATA:** `Havrankova2025` in the R package [RoBMA](https://rdrr.io/cran/RoBMA/man/Havrankova2025.html) (GPL).
