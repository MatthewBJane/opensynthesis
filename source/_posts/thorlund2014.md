---
title: 'Thorlund et al. (2014)'
subtitle: 'Comparative efficacy of triptans for the abortive treatment of migraine: A multiple treatment comparison meta-analysis'
date: 2014/01/01
authors:
- 'Thorlund, K'
- 'Mills, E J'
- 'Wu, P'
- 'Ramos, E'
- 'Chatterjee, A'
- 'Druyts, E'
- 'Goadsby, P J'
journal: 'Cephalalgia'
paper_url: 'https://doi.org/10.1177/0333102413508661'
data_url: 'https://rdrr.io/cran/MBNMAdose/man/triptans.html'
effect_size: 'Odds ratio'
count: 70
count_type: studies
tags:
- 'Medicine'
- 'Neurology'
- 'Pain'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("MBNMAdose")
    data("triptans", package = "MBNMAdose")
    View(triptans)
  after:
  - 'To save it as a spreadsheet, run `write.csv(triptans, "triptans.csv")`.'
---

**SUMMARY:** Randomized trials of seven triptans for acute migraine, measuring freedom from headache two hours after treatment.

**NOTE:** The dataset holds 70 of the paper's 74 trials. It has 182 rows, one per trial arm, with counts rather than computed odds ratios.

**DATA:** `triptans` in the R package [MBNMAdose](https://rdrr.io/cran/MBNMAdose/man/triptans.html) (GPL).
