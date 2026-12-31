---
title: 'Stanworth et al. (2005)'
subtitle: 'Granulocyte transfusions for treating infections in patients with neutropenia or neutrophil dysfunction'
date: 2005/01/01
authors:
- 'Stanworth, S'
- 'Massey, E'
- 'Hyde, C'
- 'Brunskill, S J'
- 'Navarette, C'
- 'Lucas, G'
- 'Marks, D'
- 'Paulus, U'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd005339'
data_url: 'https://rdrr.io/cran/multinma/man/transfusion.html'
effect_size: 'Risk ratio'
count: 6
count_type: studies
tags:
- 'Medicine'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("multinma")
    data("transfusion", package = "multinma")
    View(transfusion)
  after:
  - 'To save it as a spreadsheet, run `write.csv(transfusion, "transfusion.csv")`.'
---

**SUMMARY:** Randomized trials of granulocyte transfusion versus control in patients with neutropenia or neutrophil dysfunction, with deaths in each group.

**NOTE:** The dataset covers mortality only. A newer version of the review exists.

**DATA:** `transfusion` in the R package [multinma](https://rdrr.io/cran/multinma/man/transfusion.html) (GPL).
