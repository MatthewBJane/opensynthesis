---
title: 'Frank et al. (2008)'
subtitle: 'The CASP8 -652 6N del promoter polymorphism and breast cancer risk: A multicenter study'
date: 2008/01/01
authors:
- 'Frank, B'
- 'Rigas, S H'
- 'Bermejo, J L'
- 'Wiestler, M'
- 'Wagner, K'
- 'Hemminki, K'
- 'Reed, M W'
- 'Sutter, C'
- 'Wappenschmidt, B'
- 'Balasubramanian, S P'
- 'Meindl, A'
- 'Kiechle, M'
- 'Bugert, P'
- 'Schmutzler, R K'
- 'Bartram, C R'
- 'Justenhoven, C'
- 'Ko, Y-D'
- 'Brüning, T'
- 'Brauch, H'
- 'Hamann, U'
- 'Pharoah, P P D'
- 'Dunning, A M'
- 'Pooley, K A'
- 'Easton, D F'
- 'Cox, A'
- 'Burwinkel, B'
journal: 'Breast Cancer Research and Treatment'
paper_url: 'https://doi.org/10.1007/s10549-007-9752-z'
data_url: https://wviechtb.github.io/metadat/reference/dat.frank2008.html
effect_size: 'Odds ratio'
count: 4
count_type: studies
tags:
- Medicine
- Genetics
- Oncology
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.frank2008", package = "metadat")
    View(dat.frank2008)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.frank2008, "dat.frank2008.csv")`.'
---

**SUMMARY:** Case-control studies of a deletion in the CASP8 gene promoter and breast cancer risk, with genotype counts.

**DATA:** `dat.frank2008` in the R package [metadat](https://wviechtb.github.io/metadat/).
