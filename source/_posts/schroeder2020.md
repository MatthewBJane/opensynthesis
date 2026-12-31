---
title: 'Schroeder et al. (2020)'
subtitle: 'Meta-analysis of the effects of transcranial direct current stimulation on inhibitory control'
date: 2020/01/01
authors:
- 'Schroeder, P A'
- 'Schwippel, T'
- 'Wolz, I'
- 'Svaldi, J'
journal: 'Brain Stimulation'
paper_url: 'https://doi.org/10.1016/j.brs.2020.05.006'
data_url: 'https://rdrr.io/cran/psymetadata/man/schroeder2020.html'
effect_size: 'Standardized mean difference'
count: 45
count_type: studies
tags:
- 'Psychology'
- 'Neurology'
- 'Executive Functions'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("schroeder2020", package = "psymetadata")
    View(schroeder2020)
  after:
  - 'To save it as a spreadsheet, run `write.csv(schroeder2020, "schroeder2020.csv")`.'
---

**SUMMARY:** Studies testing transcranial direct current stimulation in healthy and clinical samples, measuring inhibitory control with go/no-go or stop-signal tasks.

**NOTE:** The package documentation counts 62 studies for the same 75 effect sizes; the paper says 45.

**DATA:** `schroeder2020` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/schroeder2020.html) (GPL).
