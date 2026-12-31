---
title: 'Linde et al. (2016)'
subtitle: 'Questionable assumptions hampered interpretation of a network meta-analysis of primary care depression treatments'
date: 2016/01/01
authors:
- 'Linde, K'
- 'Rücker, G'
- 'Schneider, A'
- 'Kriston, L'
journal: 'Journal of Clinical Epidemiology'
paper_url: 'https://doi.org/10.1016/j.jclinepi.2015.10.010'
data_url: https://wviechtb.github.io/metadat/reference/dat.linde2016.html
effect_size: 'Odds ratio'
count: 93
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
    data("dat.linde2016", package = "metadat")
    View(dat.linde2016)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.linde2016, "dat.linde2016.csv")`.'
---

**SUMMARY:** Trials of 22 drug and psychological treatments for depression in primary care, with treatment response.

**NOTE:** The paper's abstract reports 100 trials. The dataset holds 93 studies.

**DATA:** `dat.linde2016` in the R package [metadat](https://wviechtb.github.io/metadat/).
