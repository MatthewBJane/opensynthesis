---
title: 'Hasselblad et al. (1992)'
subtitle: 'Synthesis of environmental evidence: Nitrogen dioxide epidemiology studies'
permalink: hasselblad-eddy-and-kotchmar-1992/
date: 1992/01/01
authors:
- 'Hasselblad, V'
- 'Eddy, D M'
- 'Kotchmar, D J'
journal: 'Journal of the Air and Waste Management Association'
paper_url: 'https://doi.org/10.1080/10473289.1992.10467018'
data_url: https://wviechtb.github.io/metadat/reference/dat.dumouchel1994.html
effect_size: 'Odds ratio'
count: 9
count_type: studies
tags:
- Medicine
- Environmental Health
- Epidemiology
- Children
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.dumouchel1994", package = "metadat")
    View(dat.dumouchel1994)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.dumouchel1994, "dat.dumouchel1994.csv")`.'
---

**SUMMARY:** Studies of nitrogen dioxide exposure and respiratory illness in children.

**NOTE:** The figures come from a later technical report by DuMouchel (1994) and differ slightly from those in the paper.

**DATA:** `dat.dumouchel1994` in the R package [metadat](https://wviechtb.github.io/metadat/).
