---
title: 'Ghersi et al. (2015)'
subtitle: 'Taxane-containing regimens for metastatic breast cancer'
date: 2015/01/01
authors:
- 'Ghersi, D'
- 'Willson, M L'
- 'Chan, M M K'
- 'Simes, J'
- 'Donoghue, E'
- 'Wilcken, N'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd003366.pub3'
data_url: 'https://rdrr.io/cran/metarep/man/CD003366_CMP005.html'
effect_size: 'Risk ratio'
count: 28
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metarep")
    data("CD003366_CMP005", package = "metarep")
    View(CD003366_CMP005)
  after:
  - 'To save it as a spreadsheet, run `write.csv(CD003366_CMP005, "CD003366_CMP005.csv")`.'
---

**SUMMARY:** Randomized trials comparing chemotherapy with and without taxanes for metastatic breast cancer, with leukopaenia cases in each group.

**NOTE:** The dataset covers leukopaenia only; the review's survival outcomes use hazard ratios and are not in the file.

**DATA:** `CD003366_CMP005` in the R package [metarep](https://rdrr.io/cran/metarep/man/CD003366_CMP005.html) (GPL).
