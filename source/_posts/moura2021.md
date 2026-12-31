---
title: 'Rios Moura et al. (2021)'
subtitle: 'Assortative mating in space and time: Patterns and biases'
date: 2021/01/01
authors:
- 'Rios Moura, R'
- 'Oliveira Gonzaga, M'
- 'Silva Pinto, N'
- 'Vasconcellos-Neto, J'
- 'Requena, G S'
journal: 'Ecology Letters'
paper_url: 'https://doi.org/10.1111/ele.13690'
data_url: https://wviechtb.github.io/metadat/reference/dat.moura2021.html
effect_size: 'Correlation'
count: 457
count_type: studies
tags:
- Ecology
- Evolution
- Phylogenetic
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.moura2021", package = "metadat")
    str(dat.moura2021)
  after:
  - '`dat.moura2021` is a list with several parts. Type `dat.moura2021$` and pick one to open it.'
---

**SUMMARY:** Similarity in body size between mates across 341 animal species. There are 1,828 correlations and a phylogenetic tree.

**DATA:** `dat.moura2021` in the R package [metadat](https://wviechtb.github.io/metadat/).
