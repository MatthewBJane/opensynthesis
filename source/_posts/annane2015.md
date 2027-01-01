---
title: 'Annane et al. (2015)'
subtitle: 'Corticosteroids for treating sepsis'
date: 2015/01/01
authors:
- 'Annane, D'
- 'Bellissant, E'
- 'Bollaert, P E'
- 'Briegel, J'
- 'Keh, D'
- 'Kupfer, Y'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd002243.pub3'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.annane.html'
effect_size: 'Mean difference'
count: 12
count_type: studies
tags:
- 'Medicine'
- 'Intensive Care'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.annane", package = "altmeta")
    View(dat.annane)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.annane, "dat.annane.csv")`.'
---

**SUMMARY:** Randomized trials comparing corticosteroids with control in patients with sepsis, with length of stay in the intensive care unit.

**NOTE:** The dataset covers length of intensive care stay only. The review has a newer version (pub4).

**DATA:** `dat.annane` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.annane.html) (GPL).
