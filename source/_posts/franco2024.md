---
title: 'Franco et al. (2024)'
subtitle: 'Post-covid-19 conditions in adults: Systematic review and meta-analysis of health outcomes in controlled studies'
date: 2024/01/01
authors:
- 'Franco, J V A'
- 'Garegnani, L I'
- 'Metzendorf, M I'
- 'Heldt, K'
- 'Mumm, R'
- 'Scheidt-Nave, C'
journal: 'BMJ Medicine'
paper_url: 'https://doi.org/10.1136/bmjmed-2023-000723'
data_url: 'https://rdrr.io/cran/jarbes/man/longcovid.html'
effect_size: 'Risk ratio'
count: 33
count_type: studies
tags:
- 'Medicine'
- 'COVID-19'
- 'Epidemiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("longcovid", package = "jarbes")
    View(longcovid)
  after:
  - 'To save it as a spreadsheet, run `write.csv(longcovid, "longcovid.csv")`.'
---

**SUMMARY:** Controlled cohort studies comparing new medical diagnoses in adults with and without earlier SARS-CoV-2 infection.

**NOTE:** Rows mix risk, hazard and odds ratios, labeled in the column effect_type. The dataset covers only new medical diagnoses.

**DATA:** `longcovid` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/longcovid.html) (GPL).
