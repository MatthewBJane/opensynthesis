---
title: 'Curry et al. (2018)'
subtitle: 'Happy to help? A systematic review and meta-analysis of the effects of performing acts of kindness on the well-being of the actor'
date: 2018/01/01
authors:
- 'Curry, O S'
- 'Rowland, L A'
- 'Van Lissa, C J'
- 'Zlotowitz, S'
- 'McAlaney, J'
- 'Whitehouse, H'
journal: 'Journal of Experimental Social Psychology'
paper_url: 'https://doi.org/10.1016/j.jesp.2018.02.014'
data_url: 'https://rdrr.io/cran/metaforest/man/curry.html'
effect_size: 'Standardized mean difference'
count: 27
count_type: studies
tags:
- 'Psychology'
- 'Prosocial Behavior'
- 'Well-Being'
- 'Intervention'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaforest")
    data("curry", package = "metaforest")
    View(curry)
  after:
  - 'To save it as a spreadsheet, run `write.csv(curry, "curry.csv")`.'
---

**SUMMARY:** Experiments in which people performed acts of kindness or a control activity, measuring their own subjective well-being.

**NOTE:** The file has 56 rows; the paper reports 52 effect sizes. The original data are also at https://osf.io/sey6x/.

**DATA:** `curry` in the R package [metaforest](https://rdrr.io/cran/metaforest/man/curry.html) (GPL).
