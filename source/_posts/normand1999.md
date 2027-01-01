---
title: 'Normand (1999)'
subtitle: 'Meta-analysis: Formulating, evaluating, combining, and reporting'
date: 1999/01/01
authors:
- 'Normand, S T'
journal: 'Statistics in Medicine'
paper_url: 'https://doi.org/10.1002/(sici)1097-0258(19990215)18:3%3C321::aid-sim28%3E3.0.co;2-p'
data_url: https://wviechtb.github.io/metadat/reference/dat.normand1999.html
effect_size: 'Mean difference'
count: 9
count_type: studies
tags:
- Medicine
- Neurology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.normand1999", package = "metadat")
    View(dat.normand1999)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.normand1999, "dat.normand1999.csv")`.'
---

**SUMMARY:** Length of hospital stay for stroke patients under specialist versus routine care.

**NOTE:** The paper is a methods tutorial that uses these data as an example.

**DATA:** `dat.normand1999` in the R package [metadat](https://wviechtb.github.io/metadat/).
