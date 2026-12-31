---
title: 'van der Pol et al. (2017)'
subtitle: 'Research review: The effectiveness of multidimensional family therapy in treating adolescents with multiple behavior problems – a meta-analysis'
date: 2017/01/01
authors:
- 'van der Pol, T M'
- 'Hoeve, M'
- 'Noom, M J'
- 'Stams, G J J M'
- 'Doreleijers, T A H'
- 'van Domburgh, L'
- 'Vermeiren, R R J M'
journal: 'Journal of Child Psychology and Psychiatry'
paper_url: 'https://doi.org/10.1111/jcpp.12685'
data_url: 'https://rdrr.io/cran/metaSEM/man/vanderPol17.html'
effect_size: 'Standardized mean difference'
count: 8
count_type: studies
tags:
- 'Psychology'
- 'Children'
- 'Mental Health'
- 'Intervention'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSEM")
    data("vanderPol17", package = "metaSEM")
    View(vanderPol17)
  after:
  - 'To save it as a spreadsheet, run `write.csv(vanderPol17, "vanderPol17.csv")`.'
---

**SUMMARY:** Studies comparing multidimensional family therapy with other therapies on adolescent substance abuse, delinquency, psychopathology and family functioning.

**NOTE:** The 19 manuscripts report on 8 independent studies.

**DATA:** `vanderPol17` in the R package [metaSEM](https://rdrr.io/cran/metaSEM/man/vanderPol17.html) (GPL).
