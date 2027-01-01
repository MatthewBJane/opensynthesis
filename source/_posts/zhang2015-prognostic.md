---
title: 'Zhang et al. (2015)'
subtitle: 'Prognostic role of hormone receptors in endometrial cancer: A systematic review and meta-analysis'
permalink: zhang2015-prognostic/
date: 2015/01/01
authors:
- 'Zhang, Y'
- 'Zhao, D'
- 'Gong, C'
- 'Zhang, F'
- 'He, J'
- 'Zhang, W'
- 'Zhao, Y'
- 'Sun, J'
journal: 'World Journal of Surgical Oncology'
paper_url: 'https://doi.org/10.1186/s12957-015-0619-1'
data_url: 'https://rdrr.io/cran/metamisc/man/Zhang.html'
effect_size: 'Hazard ratio'
count: 16
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metamisc")
    data("Zhang", package = "metamisc")
    View(Zhang)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Zhang, "Zhang.csv")`.'
---

**SUMMARY:** Studies of survival in endometrial cancer patients with higher versus lower levels of the HER2 receptor.

**NOTE:** 20 rows from 16 studies; HER2 only, not the estrogen and progesterone receptor studies.

**DATA:** `Zhang` in the R package [metamisc](https://rdrr.io/cran/metamisc/man/Zhang.html) (GPL).
