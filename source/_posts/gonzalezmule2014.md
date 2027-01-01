---
title: 'Gonzalez-Mulé et al. (2014)'
subtitle: 'A meta-analysis of the relationship between general mental ability and nontask performance'
date: 2014/01/01
authors:
- 'Gonzalez-Mulé, E'
- 'Mount, M K'
- 'Oh, I-S'
journal: 'Journal of Applied Psychology'
paper_url: 'https://doi.org/10.1037/a0037547'
data_url: 'https://rdrr.io/cran/psychmeta/man/data_r_gonzalezmule_2014.html'
effect_size: 'Correlation'
count: 43
count_type: effect sizes
tags:
- 'Psychology'
- 'Industrial/Organizational'
- 'Intelligence'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psychmeta")
    data("data_r_gonzalezmule_2014", package = "psychmeta")
    View(data_r_gonzalezmule_2014)
  after:
  - 'To save it as a spreadsheet, run `write.csv(data_r_gonzalezmule_2014, "data_r_gonzalezmule_2014.csv")`.'
---

**SUMMARY:** Studies correlating general mental ability with organizational citizenship behavior at work.

**NOTE:** The dataset is an updated version covering citizenship behavior, obtained from the first author, so its row count may differ from the paper.

**DATA:** `data_r_gonzalezmule_2014` in the R package [psychmeta](https://rdrr.io/cran/psychmeta/man/data_r_gonzalezmule_2014.html) (GPL).
