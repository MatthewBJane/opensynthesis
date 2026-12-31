---
title: 'Marinho et al. (2003)'
subtitle: 'Fluoride toothpastes for preventing dental caries in children and adolescents'
date: 2003/01/01
authors:
- 'Marinho, V C'
- 'Higgins, J'
- 'Logan, S'
- 'Sheiham, A'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd002278'
data_url: 'https://rdrr.io/cran/metaplus/man/marinho.html'
effect_size: 'Prevented fraction'
count: 70
count_type: studies
tags:
- 'Medicine'
- 'Dentistry'
- 'Children'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaplus")
    data("marinho", package = "metaplus")
    View(marinho)
  after:
  - 'To save it as a spreadsheet, run `write.csv(marinho, "marinho.csv")`.'
---

**SUMMARY:** Randomized or quasi-randomized trials comparing fluoride toothpaste with placebo in children, measuring increase in tooth decay.

**NOTE:** The dataset stores group means, standard deviations and a mean effect difference rather than the prevented fraction reported in the review.

**DATA:** `marinho` in the R package [metaplus](https://rdrr.io/cran/metaplus/man/marinho.html) (GPL).
