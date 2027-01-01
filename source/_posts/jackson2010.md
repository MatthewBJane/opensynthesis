---
title: 'Jackson et al. (2010)'
subtitle: 'Tricyclic antidepressants and headaches: Systematic review and meta-analysis'
date: 2010/01/01
authors:
- 'Jackson, J L'
- 'Shimeall, W'
- 'Sessums, L'
- 'DeZee, K J'
- 'Becher, D'
- 'Diemer, M'
- 'Berbano, E'
- 'O''Malley, P G'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.c5222'
data_url: 'https://rdrr.io/cran/mmeta/man/withdrawal.html'
effect_size: 'Risk ratio'
count: 16
count_type: studies
tags:
- 'Medicine'
- 'Neurology'
- 'Pain'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("mmeta")
    data("withdrawal", package = "mmeta")
    View(withdrawal)
  after:
  - 'To save it as a spreadsheet, run `write.csv(withdrawal, "withdrawal.csv")`.'
---

**SUMMARY:** Placebo-controlled randomized trials of tricyclic antidepressants for headache in adults, with withdrawals due to adverse events.

**NOTE:** The dataset covers withdrawals due to adverse events only.

**DATA:** `withdrawal` in the R package [mmeta](https://rdrr.io/cran/mmeta/man/withdrawal.html) (GPL).
