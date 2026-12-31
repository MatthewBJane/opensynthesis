---
title: 'Sciarretta et al. (2011)'
subtitle: 'Antihypertensive treatment and development of heart failure in hypertension: A Bayesian network meta-analysis of studies in patients with hypertension and high cardiovascular risk'
date: 2011/01/01
authors:
- 'Sciarretta, S'
- 'Palano, F'
- 'Tocci, G'
- 'Baldini, R'
- 'Volpe, M'
journal: 'Archives of Internal Medicine'
paper_url: 'https://doi.org/10.1001/archinternmed.2010.427'
data_url: 'https://rdrr.io/cran/NMA/man/heartfailure.html'
effect_size: 'Odds ratio'
count: 26
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("NMA")
    data("heartfailure", package = "NMA")
    View(heartfailure)
  after:
  - 'To save it as a spreadsheet, run `write.csv(heartfailure, "heartfailure.csv")`.'
---

**SUMMARY:** Randomized trials comparing classes of blood pressure drugs or placebo in people with hypertension or high cardiovascular risk, recording new heart failure.

**DATA:** `heartfailure` in the R package [NMA](https://rdrr.io/cran/NMA/man/heartfailure.html) (GPL).
