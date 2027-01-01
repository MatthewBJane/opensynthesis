---
title: 'Lehmann et al. (2018)'
subtitle: 'Meta-analysis of the effect of red on perceived attractiveness'
permalink: lehmann-elliot-and-calin-jageman-2018/
date: 2018/01/01
authors:
- 'Lehmann, G K'
- 'Elliot, A J'
- 'Calin-Jageman, R J'
journal: 'Evolutionary Psychology'
paper_url: 'https://doi.org/10.1177/1474704918802412'
data_url: https://wviechtb.github.io/metadat/reference/dat.lehmann2018.html
effect_size: 'Standardized mean difference'
count: 81
count_type: effect sizes
tags:
- Psychology
- Attraction
- Experimental
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.lehmann2018", package = "metadat")
    View(dat.lehmann2018)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.lehmann2018, "dat.lehmann2018.csv")`.'
---

**SUMMARY:** Experiments on whether seeing the color red makes people rate others as more attractive.

**NOTE:** The paper's abstract reports 45 effects for men rating women and 36 for women rating men.

**DATA:** `dat.lehmann2018` in the R package [metadat](https://wviechtb.github.io/metadat/).
