---
title: 'Iskander et al. (2024)'
subtitle: 'The benefits and risks of receiving investigational solid tumor drugs in randomized trials: A systematic review and meta-analysis'
date: 2024/01/01
authors:
- 'Iskander, R'
- 'Moyer, H'
- 'Fergusson, D'
- 'McGrath, S'
- 'Benedetti, A'
- 'Kimmelman, J'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/m23-2515'
data_url: 'https://rdrr.io/cran/metamedian/man/dat.lung.html'
effect_size: 'Difference of medians'
count: 30
count_type: effect sizes
tags:
- 'Medicine'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metamedian")
    data("dat.lung", package = "metamedian")
    View(dat.lung)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.lung, "dat.lung.csv")`.'
---

**SUMMARY:** Randomized trials of investigational drugs for non-small cell lung cancer, with median overall survival in experimental and comparator groups.

**NOTE:** The dataset covers lung cancer only and gives median survival per group; the paper's main metric is the hazard ratio, which is not in the dataset.

**DATA:** `dat.lung` in the R package [metamedian](https://rdrr.io/cran/metamedian/man/dat.lung.html) (GPL).
