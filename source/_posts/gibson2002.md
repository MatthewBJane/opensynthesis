---
title: 'Gibson et al. (2002)'
subtitle: 'Self-management education and regular practitioner review for adults with asthma'
date: 2002/01/01
authors:
- 'Gibson, P G'
- 'Powell, H'
- 'Wilson, A'
- 'Abramson, M J'
- 'Haywood, P'
- 'Bauman, A'
- 'Hensley, M J'
- 'Walters, E H'
- 'Roberts, J J L'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD001117'
data_url: https://wviechtb.github.io/metadat/reference/dat.gibson2002.html
effect_size: 'Standardized mean difference'
count: 15
count_type: studies
tags:
- Medicine
- Primary Care
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.gibson2002", package = "metadat")
    View(dat.gibson2002)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.gibson2002, "dat.gibson2002.csv")`.'
---

**SUMMARY:** Trials of self-management education with regular review for adults with asthma, covering days off work or school.

**NOTE:** The paper's abstract reports 25 trials. The dataset holds 15 studies.

**DATA:** `dat.gibson2002` in the R package [metadat](https://wviechtb.github.io/metadat/).
