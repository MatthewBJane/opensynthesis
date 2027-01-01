---
title: 'Aksayli et al. (2019)'
subtitle: 'The cognitive and academic benefits of Cogmed: A meta-analysis'
date: 2019/01/01
authors:
- 'Aksayli, N D'
- 'Sala, G'
- 'Gobet, F'
journal: 'Educational Research Review'
paper_url: 'https://doi.org/10.1016/j.edurev.2019.04.003'
data_url: 'https://rdrr.io/cran/psymetadata/man/aksayli2019.html'
effect_size: 'Standardized mean difference'
count: 48
count_type: studies
tags:
- 'Psychology'
- 'Memory'
- 'Cognitive'
- 'Education'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("aksayli2019", package = "psymetadata")
    View(aksayli2019)
  after:
  - 'To save it as a spreadsheet, run `write.csv(aksayli2019, "aksayli2019.csv")`.'
---

**SUMMARY:** Studies of the Cogmed working memory training program, measuring memory, attention, intelligence, language and mathematics outcomes.

**NOTE:** The package documents 48 studies, while the paper reports 50; both give 637 effect sizes.

**DATA:** `aksayli2019` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/aksayli2019.html).
