---
title: 'Bachmann et al. (2010)'
subtitle: 'Inpatient rehabilitation specifically designed for geriatric patients: Systematic review and meta-analysis of randomised controlled trials'
date: 2010/01/01
authors:
- 'Bachmann, S'
- 'Finger, C'
- 'Huss, A'
- 'Egger, M'
- 'Stuck, A E'
- 'Clough-Gorr, K M'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.c1718'
data_url: https://wviechtb.github.io/metadat/reference/dat.bachmann2010.html
effect_size: 'Odds ratio'
count: 17
count_type: studies
tags:
- Medicine
- Geriatrics
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("remotes")
    remotes::install_github("wviechtb/metadat")
    data("dat.bachmann2010", package = "metadat")
    View(dat.bachmann2010)
  after:
  - 'This dataset is only in the newest version of `metadat`, which these lines install.'
  - 'To save it as a spreadsheet, run `write.csv(dat.bachmann2010, "dat.bachmann2010.csv")`.'
---

**SUMMARY:** Randomized trials comparing inpatient rehabilitation designed for older patients with usual care, covering daily functioning, nursing home admission and death.

**NOTE:** Effects on nursing home admission and death were reported as risk ratios.

**DATA:** `dat.bachmann2010` in the R package [metadat](https://wviechtb.github.io/metadat/).
