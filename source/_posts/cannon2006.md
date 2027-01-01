---
title: 'Cannon et al. (2006)'
subtitle: 'Meta-analysis of cardiovascular outcomes trials comparing intensive versus moderate statin therapy'
date: 2006/01/01
authors:
- 'Cannon, C P'
- 'Steinberg, B A'
- 'Murphy, S A'
- 'Mega, J L'
- 'Braunwald, E'
journal: 'Journal of the American College of Cardiology'
paper_url: 'https://doi.org/10.1016/j.jacc.2006.04.070'
data_url: https://wviechtb.github.io/metadat/reference/dat.cannon2006.html
effect_size: 'Odds ratio'
count: 4
count_type: studies
tags:
- Medicine
- Cardiology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.cannon2006", package = "metadat")
    View(dat.cannon2006)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.cannon2006, "dat.cannon2006.csv")`.'
---

**SUMMARY:** Large trials of intensive versus moderate statin therapy, with coronary, stroke and death outcomes.

**DATA:** `dat.cannon2006` in the R package [metadat](https://wviechtb.github.io/metadat/).
