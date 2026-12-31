---
title: 'Craft et al. (2003)'
subtitle: 'The relationship between the Competitive State Anxiety Inventory-2 and sport performance: A meta-analysis'
date: 2003/01/01
authors:
- 'Craft, L L'
- 'Magyar, T M'
- 'Becker, B J'
- 'Feltz, D L'
journal: 'Journal of Sport and Exercise Psychology'
paper_url: 'https://doi.org/10.1123/jsep.25.1.44'
data_url: https://wviechtb.github.io/metadat/reference/dat.craft2003.html
effect_size: 'Correlation'
count: 10
count_type: studies
tags:
- Psychology
- Sport
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.craft2003", package = "metadat")
    View(dat.craft2003)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.craft2003, "dat.craft2003.csv")`.'
---

**SUMMARY:** Correlations among anxiety, self-confidence and sport performance, measured before competition with the CSAI-2.

**NOTE:** The dataset is a subset of the studies in the paper.

**DATA:** `dat.craft2003` in the R package [metadat](https://wviechtb.github.io/metadat/).
