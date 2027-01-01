---
title: 'Raudenbush and Bryk (1985)'
subtitle: 'Empirical Bayes meta-analysis'
date: 1985/01/01
authors:
- 'Raudenbush, S W'
- 'Bryk, A S'
journal: 'Journal of Educational Statistics'
paper_url: 'https://doi.org/10.3102/10769986010002075'
data_url: https://wviechtb.github.io/metadat/reference/dat.raudenbush1985.html
effect_size: 'Standardized mean difference'
count: 19
count_type: studies
tags:
- Education
- Intelligence
- Experimental
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.raudenbush1985", package = "metadat")
    View(dat.raudenbush1985)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.raudenbush1985, "dat.raudenbush1985.csv")`.'
---

**SUMMARY:** Experiments on whether teachers' expectations change their pupils' IQ scores, with the weeks of prior contact.

**NOTE:** The studies were first reviewed in Raudenbush (1984).

**DATA:** `dat.raudenbush1985` in the R package [metadat](https://wviechtb.github.io/metadat/).
