---
title: 'Chiarito et al. (2020)'
subtitle: 'Monotherapy with a P2Y12 inhibitor or aspirin for secondary prevention in patients with established atherosclerosis: A systematic review and meta-analysis'
date: 2020/01/01
authors:
- 'Chiarito, M'
- 'Sanz-Sánchez, J'
- 'Cannata, F'
- 'Cao, D'
- 'Sturla, M'
- 'Panico, C'
- 'Godino, C'
- 'Regazzoli, D'
- 'Reimers, B'
- 'De Caterina, R'
- 'Condorelli, G'
- 'Ferrante, G'
- 'Stefanini, G G'
journal: 'The Lancet'
paper_url: 'https://doi.org/10.1016/s0140-6736(20)30315-9'
data_url: https://wviechtb.github.io/metadat/reference/dat.chiarito2020.html
effect_size: 'Odds ratio'
count: 9
count_type: studies
tags:
- Medicine
- Cardiology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.chiarito2020", package = "metadat")
    View(dat.chiarito2020)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.chiarito2020, "dat.chiarito2020.csv")`.'
---

**SUMMARY:** Randomized trials comparing P2Y12 inhibitors with aspirin for preventing further events in people with atherosclerosis. Risk-of-bias ratings are included.

**DATA:** `dat.chiarito2020` in the R package [metadat](https://wviechtb.github.io/metadat/).
