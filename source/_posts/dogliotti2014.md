---
title: 'Dogliotti et al. (2014)'
subtitle: 'Current and new oral antithrombotics in non-valvular atrial fibrillation: A network meta-analysis of 79808 patients'
permalink: dogliotti-paolasso-and-giugliano-2014/
date: 2014/01/01
authors:
- 'Dogliotti, A'
- 'Paolasso, E'
- 'Giugliano, R P'
journal: 'Heart'
paper_url: 'https://doi.org/10.1136/heartjnl-2013-304347'
data_url: https://wviechtb.github.io/metadat/reference/dat.dogliotti2014.html
effect_size: 'Odds ratio'
count: 20
count_type: studies
tags:
- Medicine
- Cardiology
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.dogliotti2014", package = "metadat")
    View(dat.dogliotti2014)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.dogliotti2014, "dat.dogliotti2014.csv")`.'
---

**SUMMARY:** Trials of eight antithrombotic treatments for preventing stroke in people with atrial fibrillation.

**DATA:** `dat.dogliotti2014` in the R package [metadat](https://wviechtb.github.io/metadat/).
