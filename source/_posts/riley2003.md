---
title: 'Riley et al. (2003)'
subtitle: 'A systematic review and evaluation of the use of tumour markers in paediatric oncology: Ewing''s sarcoma and neuroblastoma'
date: 2003/01/01
authors:
- 'Riley, R D'
- 'Burchill, S A'
- 'Abrams, K R'
- 'Heney, D'
- 'Lambert, P C'
- 'Jones, D R'
- 'Sutton, A J'
- 'Young, B'
- 'Wailoo, A J'
- 'Lewis, I J'
journal: 'Health Technology Assessment'
paper_url: 'https://doi.org/10.3310/hta7050'
data_url: https://wviechtb.github.io/metadat/reference/dat.riley2003.html
effect_size: 'Hazard ratio'
count: 81
count_type: studies
tags:
- Medicine
- Oncology
- Children
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.riley2003", package = "metadat")
    View(dat.riley2003)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.riley2003, "dat.riley2003.csv")`.'
---

**SUMMARY:** MYC-N levels as a predictor of overall and disease-free survival in neuroblastoma.

**NOTE:** The data come from later papers by the same group (Riley et al., 2007; Riley, 2011).

**DATA:** `dat.riley2003` in the R package [metadat](https://wviechtb.github.io/metadat/).
