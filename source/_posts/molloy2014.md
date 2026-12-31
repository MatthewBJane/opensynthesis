---
title: 'Molloy et al. (2014)'
subtitle: 'Conscientiousness and medication adherence: A meta-analysis'
permalink: molloy-o-carroll-and-ferguson-2014/
date: 2014/01/01
authors:
- 'Molloy, G J'
- 'O''Carroll, R E'
- 'Ferguson, E'
journal: 'Annals of Behavioral Medicine'
paper_url: 'https://doi.org/10.1007/s12160-013-9524-4'
data_url: https://wviechtb.github.io/metadat/reference/dat.molloy2014.html
effect_size: 'Correlation'
count: 16
count_type: studies
tags:
- Psychology
- Medicine
- Personality
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.molloy2014", package = "metadat")
    View(dat.molloy2014)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.molloy2014, "dat.molloy2014.csv")`.'
---

**SUMMARY:** Relationship between conscientiousness and taking medication as prescribed.

**DATA:** `dat.molloy2014` in the R package [metadat](https://wviechtb.github.io/metadat/).
