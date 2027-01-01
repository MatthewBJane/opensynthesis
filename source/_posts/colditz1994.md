---
title: 'Colditz et al. (1994)'
subtitle: 'Efficacy of BCG vaccine in the prevention of tuberculosis: Meta-analysis of the published literature'
date: 1994/01/01
authors:
- 'Colditz, G A'
- 'Brewer, T F'
- 'Berkey, C S'
- 'Wilson, M E'
- 'Burdick, E'
- 'Fineberg, H V'
- 'Mosteller, F'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.1994.03510330076038'
data_url: https://wviechtb.github.io/metadat/reference/dat.colditz1994.html
effect_size: 'Risk ratio'
count: 13
count_type: studies
tags:
- Medicine
- Infectious Disease
- Vaccines
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.colditz1994", package = "metadat")
    View(dat.colditz1994)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.colditz1994, "dat.colditz1994.csv")`.'
---

**SUMMARY:** Trials of the BCG vaccine against tuberculosis, with each study's latitude and method of allocation. It is a widely used teaching example.

**NOTE:** The paper's abstract reports 14 trials and 12 case-control studies. The dataset holds 13 studies.

**DATA:** `dat.colditz1994` in the R package [metadat](https://wviechtb.github.io/metadat/).
