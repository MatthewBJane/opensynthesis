---
title: 'Besson et al. (2016)'
subtitle: 'Effect of maternal diet on offspring coping styles in rodents: A systematic review and meta-analysis'
date: 2016/01/01
authors:
- 'Besson, A A'
- 'Lagisz, M'
- 'Senior, A M'
- 'Hector, K L'
- 'Nakagawa, S'
journal: 'Biological Reviews'
paper_url: 'https://doi.org/10.1111/brv.12210'
data_url: https://wviechtb.github.io/metadat/reference/dat.besson2016.html
effect_size: 'Standardized mean difference'
count: 46
count_type: studies
tags:
- Biology
- Ecology
- Experimental
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.besson2016", package = "metadat")
    View(dat.besson2016)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.besson2016, "dat.besson2016.csv")`.'
---

**SUMMARY:** Rodent experiments on how a mother's diet around pregnancy affects the activity, exploration and anxiety of her offspring.

**NOTE:** The abstract counts 46 studies, but the file has 55 study identifiers and 473 comparisons.

**DATA:** `dat.besson2016` in the R package [metadat](https://wviechtb.github.io/metadat/).
