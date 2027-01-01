---
title: 'Bauer et al. (2002)'
subtitle: 'Prevention of recurrent urinary tract infections with immuno-active E. coli fractions: A meta-analysis of five placebo-controlled double-blind studies'
date: 2002/01/01
authors:
- 'Bauer, H W'
- 'Rahlfs, V W'
- 'Lauener, P A'
- 'Bleßmann, G S S'
journal: 'International Journal of Antimicrobial Agents'
paper_url: 'https://doi.org/10.1016/s0924-8579(02)00106-1'
data_url: https://wviechtb.github.io/metadat/reference/dat.bauer2002.html
effect_size: 'Probability of superiority'
count: 5
count_type: studies
tags:
- Medicine
- Urology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.bauer2002", package = "metadat")
    View(dat.bauer2002)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bauer2002, "dat.bauer2002.csv")`.'
---

**SUMMARY:** Placebo-controlled trials of the bacterial extract OM-89 (Uro-Vaxom) for preventing repeat urinary tract infections.

**DATA:** `dat.bauer2002` in the R package [metadat](https://wviechtb.github.io/metadat/).
