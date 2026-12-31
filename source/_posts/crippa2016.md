---
title: 'Crippa and Orsini (2016)'
subtitle: 'Dose-response meta-analysis of differences in means'
date: 2016/01/01
authors:
- 'Crippa, A'
- 'Orsini, N'
journal: 'BMC Medical Research Methodology'
paper_url: 'https://doi.org/10.1186/s12874-016-0189-0'
data_url: 'https://rdrr.io/cran/dosresmeta/man/ari.html'
effect_size: 'Mean difference'
count: 5
count_type: studies
tags:
- 'Medicine'
- 'Schizophrenia'
- 'Dose-Response'
- 'Psychiatry'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("dosresmeta")
    data("ari", package = "dosresmeta")
    View(ari)
  after:
  - 'To save it as a spreadsheet, run `write.csv(ari, "ari.csv")`.'
---

**SUMMARY:** Randomized trials of aripiprazole at several doses in schizoaffective patients, measuring change in symptom scores on the PANSS.

**NOTE:** The dataset has 18 rows, one per dose group, with means and standard deviations rather than computed effect sizes.

**DATA:** `ari` in the R package [dosresmeta](https://rdrr.io/cran/dosresmeta/man/ari.html) (GPL).
