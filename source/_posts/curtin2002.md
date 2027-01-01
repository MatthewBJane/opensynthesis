---
title: 'Curtin et al. (2002)'
subtitle: 'Meta-analysis combining parallel and cross-over clinical trials. I: Continuous outcomes'
permalink: curtin-altman-and-elbourne-2002/
date: 2002/01/01
authors:
- 'Curtin, F'
- 'Altman, D G'
- 'Elbourne, D'
journal: 'Statistics in Medicine'
paper_url: 'https://doi.org/10.1002/sim.1205'
data_url: https://wviechtb.github.io/metadat/reference/dat.curtin2002.html
effect_size: 'Mean difference'
count: 21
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
    data("dat.curtin2002", package = "metadat")
    View(dat.curtin2002)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.curtin2002, "dat.curtin2002.csv")`.'
---

**SUMMARY:** Cross-over trials of potassium supplements for lowering diastolic blood pressure.

**NOTE:** The paper is about methods for combining trial designs and uses these data as an example.

**DATA:** `dat.curtin2002` in the R package [metadat](https://wviechtb.github.io/metadat/).
