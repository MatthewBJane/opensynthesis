---
title: 'Michael et al. (2013)'
subtitle: 'On the (non)persuasive power of a brain image'
date: 2013/01/01
authors:
- 'Michael, R B'
- 'Newman, E J'
- 'Vuorre, M'
- 'Cumming, G'
- 'Garry, M'
journal: 'Psychonomic Bulletin and Review'
paper_url: 'https://doi.org/10.3758/s13423-013-0391-6'
data_url: https://wviechtb.github.io/metadat/reference/dat.michael2013.html
effect_size: 'Mean difference'
count: 12
count_type: effect sizes
tags:
- Psychology
- Persuasion
- Experimental
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.michael2013", package = "metadat")
    View(dat.michael2013)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.michael2013, "dat.michael2013.csv")`.'
---

**SUMMARY:** Experiments on whether adding a brain image makes a scientific claim more convincing. They include ten replications by the authors.

**DATA:** `dat.michael2013` in the R package [metadat](https://wviechtb.github.io/metadat/).
