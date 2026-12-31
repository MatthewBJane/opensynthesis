---
title: 'Higgins et al. (2008)'
subtitle: 'Imputation methods for missing outcome data in meta-analysis of clinical trials'
permalink: higgins-white-and-wood-2008/
date: 2008/01/01
authors:
- 'Higgins, J P T'
- 'White, I R'
- 'Wood, A M'
journal: 'Clinical Trials'
paper_url: 'https://doi.org/10.1177/1740774508091600'
data_url: https://wviechtb.github.io/metadat/reference/dat.higgins2008.html
effect_size: 'Odds ratio'
count: 17
count_type: studies
tags:
- Medicine
- Psychiatry
- Schizophrenia
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.higgins2008", package = "metadat")
    View(dat.higgins2008)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.higgins2008, "dat.higgins2008.csv")`.'
---

**SUMMARY:** Trials of haloperidol versus placebo for schizophrenia, including how many outcomes were missing in each group.

**NOTE:** The paper is about methods for missing data and uses these data as its example.

**DATA:** `dat.higgins2008` in the R package [metadat](https://wviechtb.github.io/metadat/).
