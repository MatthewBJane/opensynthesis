---
title: 'Canner (1987)'
subtitle: 'An overview of six clinical trials of aspirin in coronary heart disease'
date: 1987/01/01
authors:
- 'Canner, P L'
journal: 'Statistics in Medicine'
paper_url: 'https://doi.org/10.1002/sim.4780060310'
data_url: 'https://rdrr.io/cran/bayesmeta/man/Peto1980.html'
effect_size: 'Odds ratio'
count: 6
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("bayesmeta")
    data("Peto1980", package = "bayesmeta")
    View(Peto1980)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Peto1980, "Peto1980.csv")`.'
---

**SUMMARY:** Placebo-controlled trials of aspirin in patients after a heart attack, with deaths from any cause in each group.

**DATA:** `Peto1980` in the R package [bayesmeta](https://rdrr.io/cran/bayesmeta/man/Peto1980.html) (GPL).
