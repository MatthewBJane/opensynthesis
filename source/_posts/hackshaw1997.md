---
title: 'Hackshaw et al. (1997)'
subtitle: 'The accumulated evidence on lung cancer and environmental tobacco smoke'
permalink: hackshaw-law-and-wald-1997/
date: 1997/01/01
authors:
- 'Hackshaw, A K'
- 'Law, M R'
- 'Wald, N J'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.315.7114.980'
data_url: https://wviechtb.github.io/metadat/reference/dat.hackshaw1998.html
effect_size: 'Risk ratio'
count: 37
count_type: studies
tags:
- Medicine
- Epidemiology
- Oncology
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.hackshaw1998", package = "metadat")
    View(dat.hackshaw1998)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.hackshaw1998, "dat.hackshaw1998.csv")`.'
---

**SUMMARY:** Lung cancer in women who never smoked and whose husbands did or did not smoke.

**NOTE:** The file stores the estimates as odds ratios.

**DATA:** `dat.hackshaw1998` in the R package [metadat](https://wviechtb.github.io/metadat/).
