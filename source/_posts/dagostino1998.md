---
title: 'D''Agostino et al. (1998)'
subtitle: 'The effectiveness of antihistamines in reducing the severity of runny nose and sneezing: A meta-analysis'
date: 1998/01/01
authors:
- 'D''Agostino, R B'
- 'Weintraub, M'
- 'Russell, H K'
- 'Stepanians, M'
- 'D''Agostino, R B'
- 'Cantilena, L R'
- 'Graumlich, J F'
- 'Maldonado, S'
- 'Honig, P'
- 'Anello, C'
journal: 'Clinical Pharmacology and Therapeutics'
paper_url: 'https://doi.org/10.1016/S0009-9236(98)90049-2'
data_url: https://wviechtb.github.io/metadat/reference/dat.dagostino1998.html
effect_size: 'Standardized mean difference'
count: 9
count_type: studies
tags:
- Medicine
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.dagostino1998", package = "metadat")
    View(dat.dagostino1998)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.dagostino1998, "dat.dagostino1998.csv")`.'
---

**SUMMARY:** Trials of antihistamines for runny nose and sneezing in the common cold, after one and two days of treatment.

**DATA:** `dat.dagostino1998` in the R package [metadat](https://wviechtb.github.io/metadat/).
