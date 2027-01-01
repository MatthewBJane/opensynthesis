---
title: 'Laopaiboon et al. (2015)'
subtitle: 'Azithromycin for acute lower respiratory tract infections'
permalink: laopaiboon-panpanich-and-swa-mya-2015/
date: 2015/01/01
authors:
- 'Laopaiboon, M'
- 'Panpanich, R'
- 'Swa Mya, K'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD001954.pub4'
data_url: https://wviechtb.github.io/metadat/reference/dat.laopaiboon2015.html
effect_size: 'Risk ratio'
count: 15
count_type: studies
tags:
- Medicine
- Infectious Disease
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.laopaiboon2015", package = "metadat")
    View(dat.laopaiboon2015)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.laopaiboon2015, "dat.laopaiboon2015.csv")`.'
---

**SUMMARY:** Trials of azithromycin versus amoxicillin, with or without clavulanic acid, for acute lower respiratory tract infections, with treatment failures.

**DATA:** `dat.laopaiboon2015` in the R package [metadat](https://wviechtb.github.io/metadat/).
