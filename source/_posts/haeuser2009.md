---
title: 'Häuser et al. (2009)'
subtitle: 'Treatment of fibromyalgia syndrome with antidepressants: A meta-analysis'
date: 2009/01/01
authors:
- 'Häuser, W'
- 'Bernardy, K'
- 'Üçeyler, N'
- 'Sommer, C'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.2008.944'
data_url: https://wviechtb.github.io/metadat/reference/dat.haeuser2009.html
effect_size: 'Standardized mean difference'
count: 14
count_type: studies
tags:
- Medicine
- Rheumatology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("remotes")
    remotes::install_github("wviechtb/metadat")
    data("dat.haeuser2009", package = "metadat")
    View(dat.haeuser2009)
  after:
  - 'This dataset is only in the newest version of `metadat`, which these lines install.'
  - 'To save it as a spreadsheet, run `write.csv(dat.haeuser2009, "dat.haeuser2009.csv")`.'
---

**SUMMARY:** Trials of antidepressants for fibromyalgia, covering pain, fatigue, sleep, mood and quality of life.

**NOTE:** The paper's abstract reports 18 trials. The dataset holds 14 studies.

**DATA:** `dat.haeuser2009` in the R package [metadat](https://wviechtb.github.io/metadat/).
