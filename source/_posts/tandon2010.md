---
title: 'Tandon et al. (2010)'
subtitle: 'A systematic review of p53 as a prognostic factor of survival in squamous cell carcinoma of the four main anatomical subsites of the head and neck'
date: 2010/01/01
authors:
- 'Tandon, S'
- 'Tudur-Smith, C'
- 'Riley, R D'
- 'Boyd, M T'
- 'Jones, T M'
journal: 'Cancer Epidemiology, Biomarkers and Prevention'
paper_url: 'https://doi.org/10.1158/1055-9965.epi-09-0981'
data_url: 'https://rdrr.io/cran/mixmeta/man/p53.html'
effect_size: 'Hazard ratio'
count: 6
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("mixmeta")
    data("p53", package = "mixmeta")
    View(p53)
  after:
  - 'To save it as a spreadsheet, run `write.csv(p53, "p53.csv")`.'
---

**SUMMARY:** Observational studies of oropharyngeal squamous cell carcinoma comparing disease-free and overall survival by p53 status.

**NOTE:** The dataset covers only the oropharynx studies; 3 of the 6 report disease-free survival.

**DATA:** `p53` in the R package [mixmeta](https://rdrr.io/cran/mixmeta/man/p53.html) (GPL).
