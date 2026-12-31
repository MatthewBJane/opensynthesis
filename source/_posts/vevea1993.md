---
title: 'Vevea et al. (1993)'
subtitle: 'Assessing the effects of selection bias on validity data for the General Aptitude Test Battery'
date: 1993/01/01
authors:
- 'Vevea, J L'
- 'Clements, N C'
- 'Hedges, L V'
journal: 'Journal of Applied Psychology'
paper_url: 'https://doi.org/10.1037/0021-9010.78.6.981'
data_url: 'https://rdrr.io/cran/weightr/man/dat.gatb.html'
effect_size: 'Correlation'
count: 755
count_type: studies
tags:
- 'Psychology'
- 'Industrial/Organizational'
- 'Testing'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("weightr")
    data("dat.gatb", package = "weightr")
    View(dat.gatb)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.gatb, "dat.gatb.csv")`.'
---

**SUMMARY:** Validity studies correlating General Aptitude Test Battery scores with job performance.

**NOTE:** The file holds only Fisher's z values and variances for the General Ability scale, without study names.

**DATA:** `dat.gatb` in the R package [weightr](https://rdrr.io/cran/weightr/man/dat.gatb.html) (GPL).
