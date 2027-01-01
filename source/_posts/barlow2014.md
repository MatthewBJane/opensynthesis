---
title: 'Barlow et al. (2014)'
subtitle: 'Group-based parent training programmes for improving parental psychosocial health'
date: 2014/01/01
authors:
- 'Barlow, J'
- 'Smailagic, N'
- 'Huband, N'
- 'Roloff, V'
- 'Bennett, C'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd002020.pub4'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.barlow.html'
effect_size: 'Standardized mean difference'
count: 26
count_type: studies
tags:
- 'Psychology'
- 'Mental Health'
- 'Child-Parent Relationships'
- 'Intervention'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.barlow", package = "altmeta")
    View(dat.barlow)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.barlow, "dat.barlow.csv")`.'
---

**SUMMARY:** Randomized trials comparing group-based parenting programs with control, with parental psychosocial health within four weeks after the program.

**NOTE:** The dataset covers one outcome of the review; the package page does not name it.

**DATA:** `dat.barlow` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.barlow.html) (GPL).
