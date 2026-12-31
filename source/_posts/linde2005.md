---
title: 'Linde et al. (2005)'
subtitle: 'St John''s wort for depression: Meta-analysis of randomised controlled trials'
date: 2005/01/01
authors:
- 'Linde, K'
- 'Berner, M'
- 'Egger, M'
- 'Mulrow, C'
journal: 'British Journal of Psychiatry'
paper_url: 'https://doi.org/10.1192/bjp.186.2.99'
data_url: https://wviechtb.github.io/metadat/reference/dat.linde2005.html
effect_size: 'Risk ratio'
count: 26
count_type: studies
tags:
- Medicine
- Psychiatry
- Depression
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.linde2005", package = "metadat")
    View(dat.linde2005)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.linde2005, "dat.linde2005.csv")`.'
---

**SUMMARY:** Placebo-controlled trials of St. John's wort for depression, with treatment response.

**NOTE:** The paper's abstract reports 37 trials. The dataset holds 26 studies.

**DATA:** `dat.linde2005` in the R package [metadat](https://wviechtb.github.io/metadat/).
