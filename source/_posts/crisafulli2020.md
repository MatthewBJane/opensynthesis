---
title: 'Crisafulli et al. (2020)'
subtitle: 'Global epidemiology of Duchenne muscular dystrophy: An updated systematic review and meta-analysis'
date: 2020/01/01
authors:
- 'Crisafulli, S'
- 'Sultana, J'
- 'Fontana, A'
- 'Salvo, F'
- 'Messina, S'
- 'Trifiro, G'
journal: 'Orphanet Journal of Rare Diseases'
paper_url: 'https://doi.org/10.1186/s13023-020-01430-8'
data_url: https://wviechtb.github.io/metadat/reference/dat.crisafulli2020.html
effect_size: 'Proportion'
count: 26
count_type: studies
tags:
- Medicine
- Epidemiology
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.crisafulli2020", package = "metadat")
    View(dat.crisafulli2020)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.crisafulli2020, "dat.crisafulli2020.csv")`.'
---

**SUMMARY:** Estimates of how many children are born with Duchenne muscular dystrophy, from several countries.

**NOTE:** The paper's abstract reports 40 studies. The dataset holds 26 studies. The data cover birth prevalence only, and leave out one study treated as an outlier.

**DATA:** `dat.crisafulli2020` in the R package [metadat](https://wviechtb.github.io/metadat/).
