---
title: 'Nissen and Wolski (2007)'
subtitle: 'Effect of Rosiglitazone on the risk of myocardial infarction and death from cardiovascular causes'
date: 2007/01/01
authors:
- 'Nissen, S E'
- 'Wolski, K'
journal: 'New England Journal of Medicine'
paper_url: 'https://doi.org/10.1056/NEJMoa072761'
data_url: https://wviechtb.github.io/metadat/reference/dat.nissen2007.html
effect_size: 'Odds ratio'
count: 42
count_type: studies
tags:
- Medicine
- Cardiology
- Diabetes
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.nissen2007", package = "metadat")
    View(dat.nissen2007)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.nissen2007, "dat.nissen2007.csv")`.'
---

**SUMMARY:** Trials of the diabetes drug rosiglitazone, with heart attacks and cardiovascular deaths. Many trials had no events.

**DATA:** `dat.nissen2007` in the R package [metadat](https://wviechtb.github.io/metadat/).
