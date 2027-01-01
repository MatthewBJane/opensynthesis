---
title: 'Anand and Yusuf (1999)'
subtitle: 'Oral anticoagulant therapy in patients with coronary artery disease: A meta-analysis'
date: 1999/01/01
authors:
- 'Anand, S S'
- 'Yusuf, S'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.282.21.2058'
data_url: https://wviechtb.github.io/metadat/reference/dat.anand1999.html
effect_size: 'Odds ratio'
count: 31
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
    data("dat.anand1999", package = "metadat")
    View(dat.anand1999)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.anand1999, "dat.anand1999.csv")`.'
---

**SUMMARY:** Randomized trials of oral anticoagulants in people with coronary artery disease, with deaths in the treated and control groups.

**NOTE:** The file has 34 rows because three trials contribute two comparisons.

**DATA:** `dat.anand1999` in the R package [metadat](https://wviechtb.github.io/metadat/).
