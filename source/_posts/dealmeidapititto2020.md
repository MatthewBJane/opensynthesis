---
title: 'de Almeida-Pititto et al. (2020)'
subtitle: 'Severity and mortality of COVID 19 in patients with diabetes, hypertension and cardiovascular disease: A meta-analysis'
date: 2020/01/01
authors:
- 'de Almeida-Pititto, B'
- 'Dualib, P M'
- 'Zajdenverg, L'
- 'Dantas, J R'
- 'de Souza, F D'
- 'Rodacki, M'
- 'Bertoluci, M C'
- 'Brazilian Diabetes Society Study Group (SBD)'
journal: 'Diabetology and Metabolic Syndrome'
paper_url: 'https://doi.org/10.1186/s13098-020-00586-4'
data_url: 'https://rdrr.io/cran/jarbes/man/covid19.html'
effect_size: 'Odds ratio'
count: 35
count_type: studies
tags:
- 'Medicine'
- 'COVID-19'
- 'Diabetes'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("covid19", package = "jarbes")
    View(covid19)
  after:
  - 'To save it as a spreadsheet, run `write.csv(covid19, "covid19.csv")`.'
---

**SUMMARY:** Observational studies relating diabetes, hypertension, cardiovascular disease and ACEI/ARB use to severity and mortality of COVID-19.

**NOTE:** The file has 89 rows from 35 studies; the paper included 40 articles.

**DATA:** `covid19` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/covid19.html) (GPL).
