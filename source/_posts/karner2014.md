---
title: 'Karner et al. (2014)'
subtitle: 'Tiotropium versus placebo for chronic obstructive pulmonary disease'
permalink: karner-chong-and-poole-2014/
date: 2014/01/01
authors:
- 'Karner, C'
- 'Chong, J'
- 'Poole, P'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd009285.pub3'
data_url: https://wviechtb.github.io/metadat/reference/dat.karner2014.html
effect_size: 'Odds ratio'
count: 22
count_type: studies
tags:
- Medicine
- Pulmonology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.karner2014", package = "metadat")
    View(dat.karner2014)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.karner2014, "dat.karner2014.csv")`.'
---

**SUMMARY:** Trials of tiotropium versus placebo for chronic obstructive pulmonary disease, covering exacerbations, hospital stays, deaths and lung function.

**NOTE:** Lung function and quality of life were analyzed as mean differences.

**DATA:** `dat.karner2014` in the R package [metadat](https://wviechtb.github.io/metadat/).
