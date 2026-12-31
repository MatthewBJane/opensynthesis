---
title: 'Nakagawa et al. (2007)'
subtitle: 'Assessing the function of house sparrows'' bib size using a flexible meta-analysis method'
date: 2007/01/01
authors:
- 'Nakagawa, S'
- 'Ockendon, N'
- 'Gillespie, D O S'
- 'Hatchwell, B J'
- 'Burke, T'
journal: 'Behavioral Ecology'
paper_url: 'https://doi.org/10.1093/beheco/arm050'
data_url: https://wviechtb.github.io/metadat/reference/dat.nakagawa2007.html
effect_size: 'Correlation'
count: 15
count_type: studies
tags:
- Ecology
- Animal Behavior
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.nakagawa2007", package = "metadat")
    View(dat.nakagawa2007)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.nakagawa2007, "dat.nakagawa2007.csv")`.'
---

**SUMMARY:** Associations between the size of a male house sparrow's bib and its social status.

**NOTE:** The paper looks at six correlates of bib size. The dataset covers only one.

**DATA:** `dat.nakagawa2007` in the R package [metadat](https://wviechtb.github.io/metadat/).
