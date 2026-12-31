---
title: 'Linde et al. (2015)'
subtitle: 'Efficacy and acceptability of pharmacological treatments for depressive disorders in primary care: Systematic review and network meta-analysis'
date: 2015/01/01
authors:
- 'Linde, K'
- 'Kriston, L'
- 'Rücker, G'
- 'Jamil, S'
- 'Schumann, I'
- 'Meissner, K'
- 'Sigterman, K'
- 'Schneider, A'
journal: 'Annals of Family Medicine'
paper_url: 'https://doi.org/10.1370/afm.1687'
data_url: https://wviechtb.github.io/metadat/reference/dat.linde2015.html
effect_size: 'Odds ratio'
count: 66
count_type: studies
tags:
- Medicine
- Primary Care
- Depression
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.linde2015", package = "metadat")
    View(dat.linde2015)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.linde2015, "dat.linde2015.csv")`.'
---

**SUMMARY:** Trials of antidepressant classes in primary care, covering response, remission, dropout and side effects.

**DATA:** `dat.linde2015` in the R package [metadat](https://wviechtb.github.io/metadat/).
