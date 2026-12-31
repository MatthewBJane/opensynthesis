---
title: 'Fukkink and Lont (2007)'
subtitle: 'Does training matter? A meta-analysis and review of caregiver training studies'
date: 2007/01/01
authors:
- 'Fukkink, R G'
- 'Lont, A'
journal: 'Early Childhood Research Quarterly'
paper_url: 'https://doi.org/10.1016/j.ecresq.2007.04.005'
data_url: 'https://rdrr.io/cran/metaforest/man/fukkink_lont.html'
effect_size: 'Standardized mean difference'
count: 17
count_type: studies
tags:
- 'Education'
- 'Children'
- 'Teaching'
- 'Intervention'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaforest")
    data("fukkink_lont", package = "metaforest")
    View(fukkink_lont)
  after:
  - 'To save it as a spreadsheet, run `write.csv(fukkink_lont, "fukkink_lont.csv")`.'
---

**SUMMARY:** Experimental studies of specialized training for childcare caregivers, measuring caregivers' knowledge, skills, and attitudes.

**NOTE:** The file has 78 rows from 17 studies.

**DATA:** `fukkink_lont` in the R package [metaforest](https://rdrr.io/cran/metaforest/man/fukkink_lont.html) (GPL).
