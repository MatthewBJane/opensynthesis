---
title: 'Credé et al. (2010)'
subtitle: 'Class attendance in college: A meta-analytic review of the relationship of class attendance with grades and student characteristics'
permalink: crede-roch-and-kieszczynka-2010/
date: 2010/01/01
authors:
- 'Credé, M'
- 'Roch, S G'
- 'Kieszczynka, U M'
journal: 'Review of Educational Research'
paper_url: 'https://doi.org/10.3102/0034654310362998'
data_url: https://wviechtb.github.io/metadat/reference/dat.crede2010.html
effect_size: 'Correlation'
count: 68
count_type: studies
tags:
- Education
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.crede2010", package = "metadat")
    View(dat.crede2010)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.crede2010, "dat.crede2010.csv")`.'
---

**SUMMARY:** Relationships between class attendance and grades among college students, with 97 correlations.

**NOTE:** The paper's abstract reports 69 samples for class grades and 33 for GPA. The dataset holds 68 studies.

**DATA:** `dat.crede2010` in the R package [metadat](https://wviechtb.github.io/metadat/).
