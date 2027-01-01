---
title: 'Gupta and Paquet (2013)'
subtitle: 'Network meta-analysis of the outcome ''participant complete clearance'' in nonimmunosuppressed participants of eight interventions for actinic keratosis: A follow-up on a Cochrane review'
date: 2013/01/01
authors:
- 'Gupta, A K'
- 'Paquet, M'
journal: 'British Journal of Dermatology'
paper_url: 'https://doi.org/10.1111/bjd.12343'
data_url: 'https://rdrr.io/cran/NMAoutlier/man/Gupta2013.html'
effect_size: 'Odds ratio'
count: 35
count_type: studies
tags:
- 'Medicine'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("NMAoutlier")
    data("Gupta2013", package = "NMAoutlier")
    View(Gupta2013)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Gupta2013, "Gupta2013.csv")`.'
---

**SUMMARY:** Randomized trials comparing treatments for actinic keratosis by the number of participants with complete clearance.

**NOTE:** Data are treatment contrasts, not arm-level counts. The file has 35 studies; the paper counts 32 publications.

**DATA:** `Gupta2013` in the R package [NMAoutlier](https://rdrr.io/cran/NMAoutlier/man/Gupta2013.html) (GPL).
