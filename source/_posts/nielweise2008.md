---
title: 'Niel-Weise et al. (2008)'
subtitle: 'Anti-infective-treated central venous catheters for total parenteral nutrition or chemotherapy: A systematic review'
permalink: niel-weise-stijnen-and-van-den-broek-2008/
date: 2008/01/01
authors:
- 'Niel-Weise, B S'
- 'Stijnen, T'
- 'van den Broek, P J'
journal: 'Journal of Hospital Infection'
paper_url: 'https://doi.org/10.1016/j.jhin.2008.02.020'
data_url: https://wviechtb.github.io/metadat/reference/dat.nielweise2008.html
effect_size: 'Rate ratio'
count: 9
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
    data("dat.nielweise2008", package = "metadat")
    View(dat.nielweise2008)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.nielweise2008, "dat.nielweise2008.csv")`.'
---

**SUMMARY:** Trials of anti-infective versus standard central venous catheters for intravenous feeding or chemotherapy, with infections per catheter day.

**DATA:** `dat.nielweise2008` in the R package [metadat](https://wviechtb.github.io/metadat/).
