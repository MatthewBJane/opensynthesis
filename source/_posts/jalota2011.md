---
title: 'Jalota et al. (2011)'
subtitle: 'Prevention of pain on injection of propofol: Systematic review and meta-analysis'
date: 2011/01/01
authors:
- 'Jalota, L'
- 'Kalira, V'
- 'George, E'
- 'Shi, Y-Y'
- 'Hornuss, C'
- 'Radke, O'
- 'Pace, N L'
- 'Apfel, C C'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.d1110'
data_url: 'https://rdrr.io/cran/metabook/man/Jalota2011.html'
effect_size: 'Risk ratio'
count: 102
count_type: studies
tags:
- 'Medicine'
- 'Pain'
- 'Surgery'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metabook")
    data("Jalota2011", package = "metabook")
    View(Jalota2011)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Jalota2011, "Jalota2011.csv")`.'
---

**SUMMARY:** Randomized trials comparing drug and non-drug ways to prevent pain from propofol injection in adults.

**NOTE:** The dataset holds 102 of the paper's 177 trials, with one row per treatment arm.

**DATA:** `Jalota2011` in the R package [metabook](https://rdrr.io/cran/metabook/man/Jalota2011.html) (GPL).
