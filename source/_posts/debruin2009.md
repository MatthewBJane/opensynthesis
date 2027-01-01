---
title: 'de Bruin et al. (2009)'
subtitle: 'Standard care quality determines treatment outcomes in control groups of HAART-adherence intervention studies: Implications for the interpretation and comparison of intervention effects'
date: 2009/01/01
authors:
- 'de Bruin, M'
- 'Viechtbauer, W'
- 'Hospers, H J'
- 'Schaalma, H P'
- 'Kok, G'
journal: 'Health Psychology'
paper_url: 'https://doi.org/10.1037/a0015989'
data_url: https://wviechtb.github.io/metadat/reference/dat.debruin2009.html
effect_size: 'Proportion'
count: 13
count_type: studies
tags:
- Medicine
- HIV
- Behavior
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.debruin2009", package = "metadat")
    View(dat.debruin2009)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.debruin2009, "dat.debruin2009.csv")`.'
---

**SUMMARY:** Share of control-group patients in HIV medication adherence trials who reached an undetectable viral load, with a score for the quality of standard care.

**DATA:** `dat.debruin2009` in the R package [metadat](https://wviechtb.github.io/metadat/).
