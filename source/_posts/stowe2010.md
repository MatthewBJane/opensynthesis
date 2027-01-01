---
title: 'Stowe et al. (2010)'
subtitle: 'Evaluation of the efficacy and safety of adjuvant treatment to levodopa therapy in Parkinson''s disease patients with motor complications'
date: 2010/01/01
authors:
- 'Stowe, R'
- 'Ives, N'
- 'Clarke, C E'
- 'Deane, K'
- 'van Hilten, J J'
- 'Wheatley, K'
- 'Gray, R'
- 'Handley, K'
- 'Furmston, A'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD007166.pub2'
data_url: https://wviechtb.github.io/metadat/reference/dat.stowe2010.html
effect_size: 'Mean difference'
count: 29
count_type: studies
tags:
- Medicine
- Neurology
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.stowe2010", package = "metadat")
    View(dat.stowe2010)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.stowe2010, "dat.stowe2010.csv")`.'
---

**SUMMARY:** Trials of three drug classes added to levodopa for Parkinson's disease, with hours of off-time per day.

**NOTE:** The paper's abstract reports 44 trials. The dataset holds 29 studies.

**DATA:** `dat.stowe2010` in the R package [metadat](https://wviechtb.github.io/metadat/).
