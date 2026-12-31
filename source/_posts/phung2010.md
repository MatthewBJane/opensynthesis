---
title: 'Phung et al. (2010)'
subtitle: 'Effect of noninsulin antidiabetic drugs added to metformin therapy on glycemic control, weight gain, and hypoglycemia in type 2 diabetes'
date: 2010/01/01
authors:
- 'Phung, O J'
- 'Scholle, J M'
- 'Talwar, M'
- 'Coleman, C I'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.2010.405'
data_url: 'https://rdrr.io/cran/NMA/man/antidiabetic.html'
effect_size: 'Mean difference'
count: 20
count_type: studies
tags:
- 'Medicine'
- 'Diabetes'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("NMA")
    data("antidiabetic", package = "NMA")
    View(antidiabetic)
  after:
  - 'To save it as a spreadsheet, run `write.csv(antidiabetic, "antidiabetic.csv")`.'
---

**SUMMARY:** Randomized trials of adding a second non-insulin drug to metformin in type 2 diabetes, recording change in HbA1c.

**NOTE:** The dataset covers only the HbA1c outcome.

**DATA:** `antidiabetic` in the R package [NMA](https://rdrr.io/cran/NMA/man/antidiabetic.html) (GPL).
