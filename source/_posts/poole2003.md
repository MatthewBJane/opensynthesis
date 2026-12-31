---
title: 'Poole and Black (2003)'
subtitle: 'Mucolytic agents for chronic bronchitis or chronic obstructive pulmonary disease'
date: 2003/01/01
authors:
- 'Poole, P J'
- 'Black, P N'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd001287'
data_url: https://wviechtb.github.io/metadat/reference/dat.poole2003.html
effect_size: 'Mean difference'
count: 19
count_type: studies
tags:
- Medicine
- Pulmonology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.poole2003", package = "metadat")
    View(dat.poole2003)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.poole2003, "dat.poole2003.csv")`.'
---

**SUMMARY:** Trials of mucolytic drugs for chronic bronchitis or chronic obstructive pulmonary disease, with flare-ups per month.

**NOTE:** The paper's abstract reports 23 trials. The dataset holds 19 studies.

**DATA:** `dat.poole2003` in the R package [metadat](https://wviechtb.github.io/metadat/).
