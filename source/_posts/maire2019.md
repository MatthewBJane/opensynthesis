---
title: 'Maire et al. (2019)'
subtitle: 'Poleward shift in large-river fish communities detected with a novel meta-analysis framework'
date: 2019/01/01
authors:
- 'Maire, A'
- 'Thierry, E'
- 'Viechtbauer, W'
- 'Daufresne, M'
journal: 'Freshwater Biology'
paper_url: 'https://doi.org/10.1111/fwb.13291'
data_url: https://wviechtb.github.io/metadat/reference/dat.maire2019.html
effect_size: 'Mann-Kendall trend statistic'
count: 35
count_type: effect sizes
tags:
- Ecology
- Climate Change
- Longitudinal
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.maire2019", package = "metadat")
    str(dat.maire2019)
  after:
  - '`dat.maire2019` is a list with several parts. Type `dat.maire2019$` and pick one to open it.'
---

**SUMMARY:** Trends in the abundance of fish species at 35 sampling stations on French rivers, with distances between stations.

**NOTE:** The count is the number of sampling stations, not published studies. Each station has three trends: for non-local, northern and non-native species.

**DATA:** `dat.maire2019` in the R package [metadat](https://wviechtb.github.io/metadat/).
