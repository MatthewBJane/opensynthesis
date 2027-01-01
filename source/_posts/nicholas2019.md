---
title: 'Nicholas et al. (2019)'
subtitle: 'Over three decades study populations in progressive multiple sclerosis have become older and more disabled, but have lower on-trial progression rates: A systematic review and meta-analysis of 43 randomised placebo-controlled trials'
date: 2019/01/01
authors:
- 'Nicholas, R S'
- 'Han, E'
- 'Raffel, J'
- 'Chataway, J'
- 'Friede, T'
journal: 'Multiple Sclerosis Journal'
paper_url: 'https://doi.org/10.1177/1352458518794063'
data_url: 'https://rdrr.io/cran/bayesmeta/man/NicholasEtAl2019.html'
effect_size: 'Proportion'
count: 28
count_type: studies
tags:
- 'Medicine'
- 'Neurology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("bayesmeta")
    data("NicholasEtAl2019", package = "bayesmeta")
    View(NicholasEtAl2019)
  after:
  - 'To save it as a spreadsheet, run `write.csv(NicholasEtAl2019, "NicholasEtAl2019.csv")`.'
---

**SUMMARY:** Randomized trials in progressive multiple sclerosis, with the proportion of placebo patients whose disability progressed within 24 months.

**NOTE:** The paper includes 43 studies; the dataset covers the 28 with disability progression percentages.

**DATA:** `NicholasEtAl2019` in the R package [bayesmeta](https://rdrr.io/cran/bayesmeta/man/NicholasEtAl2019.html) (GPL).
