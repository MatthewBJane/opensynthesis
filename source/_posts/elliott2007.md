---
title: 'Elliott and Meyer (2007)'
subtitle: 'Incident diabetes in clinical trials of antihypertensive drugs: A network meta-analysis'
date: 2007/01/01
authors:
- 'Elliott, W J'
- 'Meyer, P M'
journal: 'The Lancet'
paper_url: 'https://doi.org/10.1016/s0140-6736(07)60108-1'
data_url: 'https://rdrr.io/cran/multinma/man/diabetes.html'
effect_size: 'Odds ratio'
count: 22
count_type: studies
tags:
- 'Medicine'
- 'Diabetes'
- 'Cardiology'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("multinma")
    data("diabetes", package = "multinma")
    View(diabetes)
  after:
  - 'To save it as a spreadsheet, run `write.csv(diabetes, "diabetes.csv")`.'
---

**SUMMARY:** Randomized trials of blood pressure drugs, with new diabetes cases in each treatment group.

**NOTE:** The data are arm-level counts.

**DATA:** `diabetes` in the R package [multinma](https://rdrr.io/cran/multinma/man/diabetes.html) (GPL).
