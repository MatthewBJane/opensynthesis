---
title: 'Woodd et al. (2019)'
subtitle: 'Incidence of maternal peripartum infection: A systematic review and meta-analysis'
date: 2019/01/01
authors:
- 'Woodd, S L'
- 'Montoya, A'
- 'Barreix, M'
- 'Pi, L'
- 'Calvert, C'
- 'Rehman, A M'
- 'Chou, D'
- 'Campbell, O M R'
journal: 'PLOS Medicine'
paper_url: 'https://doi.org/10.1371/journal.pmed.1002984'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.chor.html'
effect_size: 'Proportion'
count: 21
count_type: studies
tags:
- 'Medicine'
- 'Obstetrics'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.chor", package = "altmeta")
    View(dat.chor)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.chor, "dat.chor.csv")`.'
---

**SUMMARY:** Studies of women in labor, with the share who had chorioamnionitis.

**NOTE:** The dataset covers chorioamnionitis only.

**DATA:** `dat.chor` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.chor.html) (GPL).
