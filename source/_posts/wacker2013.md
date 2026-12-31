---
title: 'Wacker et al. (2013)'
subtitle: 'Procalcitonin as a diagnostic marker for sepsis: A systematic review and meta-analysis'
date: 2013/01/01
authors:
- 'Wacker, C'
- 'Prkno, A'
- 'Brunkhorst, F M'
- 'Schlattmann, P'
journal: 'The Lancet Infectious Diseases'
paper_url: 'https://doi.org/10.1016/s1473-3099(12)70323-7'
data_url: 'https://rdrr.io/cran/CAMAN/man/PCT.html'
effect_size: 'Sensitivity and specificity'
count: 30
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Infectious Disease'
- 'Intensive Care'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    url <- "https://cran.r-project.org/src/contrib/Archive/CAMAN/CAMAN_0.78.tar.gz"
    download.file(url, "CAMAN.tar.gz", mode = "wb")
    untar("CAMAN.tar.gz")
    load("CAMAN/data/PCT.RData")
    View(PCT)
  after:
  - 'CRAN no longer offers `CAMAN`, so this takes the data from its archive.'
  - 'To save it as a spreadsheet, run `write.csv(PCT, "PCT.csv")`.'
---

**SUMMARY:** Studies of procalcitonin blood levels for telling sepsis from non-infectious systemic inflammation in critically ill patients.

**NOTE:** The file has 35 rows from 30 studies.

**DATA:** `PCT` in the R package [CAMAN](https://rdrr.io/cran/CAMAN/man/PCT.html) (GPL).
