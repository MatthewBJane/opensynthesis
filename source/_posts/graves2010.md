---
title: 'Graves et al. (2010)'
subtitle: 'Vaccines for preventing cholera: Killed whole cell or other subunit vaccines (injected)'
date: 2010/01/01
authors:
- 'Graves, P M'
- 'Deeks, J J'
- 'Demicheli, V'
- 'Jefferson, T'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.CD000974.pub2'
data_url: https://wviechtb.github.io/metadat/reference/dat.graves2010.html
effect_size: 'Risk ratio'
count: 17
count_type: effect sizes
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
    data("dat.graves2010", package = "metadat")
    View(dat.graves2010)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.graves2010, "dat.graves2010.csv")`.'
---

**SUMMARY:** Cholera cases up to seven months after injected vaccines, compared with placebo or control. Some trials contribute more than one comparison.

**NOTE:** The paper's abstract reports 16 trials. The dataset holds 17 effect sizes.

**DATA:** `dat.graves2010` in the R package [metadat](https://wviechtb.github.io/metadat/).
