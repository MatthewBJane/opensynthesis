---
title: 'Di Giuseppe et al. (2014)'
subtitle: 'Fish consumption and risk of rheumatoid arthritis: A dose-response meta-analysis'
date: 2014/01/01
authors:
- 'Di Giuseppe, D'
- 'Crippa, A'
- 'Orsini, N'
- 'Wolk, A'
journal: 'Arthritis Research and Therapy'
paper_url: 'https://doi.org/10.1186/s13075-014-0446-8'
data_url: 'https://rdrr.io/cran/dosresmeta/man/fish_ra.html'
effect_size: 'Risk ratio'
count: 6
count_type: studies
tags:
- 'Medicine'
- 'Epidemiology'
- 'Dose-Response'
- 'Rheumatology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("dosresmeta")
    data("fish_ra", package = "dosresmeta")
    View(fish_ra)
  after:
  - 'To save it as a spreadsheet, run `write.csv(fish_ra, "fish_ra.csv")`.'
---

**SUMMARY:** Case-control and cohort studies reporting the risk of rheumatoid arthritis at different levels of fish consumption.

**NOTE:** The file has 22 rows, one per exposure level, from 6 of the paper's 7 studies.

**DATA:** `fish_ra` in the R package [dosresmeta](https://rdrr.io/cran/dosresmeta/man/fish_ra.html) (GPL).
