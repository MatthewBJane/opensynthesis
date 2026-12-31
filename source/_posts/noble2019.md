---
title: 'Noble et al. (2019)'
subtitle: 'The impact of shared book reading on children''s language skills: A meta-analysis'
date: 2019/01/01
authors:
- 'Noble, C'
- 'Sala, G'
- 'Peter, M'
- 'Lingwood, J'
- 'Rowland, C'
- 'Gobet, F'
- 'Pine, J'
journal: 'Educational Research Review'
paper_url: 'https://doi.org/10.1016/j.edurev.2019.100290'
data_url: 'https://rdrr.io/cran/psymetadata/man/noble2019.html'
effect_size: 'Standardized mean difference'
count: 54
count_type: studies
tags:
- 'Education'
- 'Children'
- 'Psychology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("noble2019", package = "psymetadata")
    View(noble2019)
  after:
  - 'To save it as a spreadsheet, run `write.csv(noble2019, "noble2019.csv")`.'
---

**SUMMARY:** Studies of shared book reading interventions with children, measuring language skills.

**NOTE:** The original spreadsheet and code are at https://osf.io/34xyw/.

**DATA:** `noble2019` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/noble2019.html) (GPL).
