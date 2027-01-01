---
title: 'Röver et al. (2022)'
subtitle: 'A straightforward meta-analysis approach for oncology phase I dose-finding studies'
date: 2022/01/01
authors:
- 'Röver, C'
- 'Ursino, M'
- 'Friede, T'
- 'Zohar, S'
journal: 'Statistics in Medicine'
paper_url: 'https://doi.org/10.1002/sim.9484'
data_url: https://wviechtb.github.io/metadat/reference/dat.roever2022.html
effect_size: 'Proportion'
count: 12
count_type: studies
tags:
- Medicine
- Oncology
- Dose-Response
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.roever2022", package = "metadat")
    View(dat.roever2022)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.roever2022, "dat.roever2022.csv")`.'
---

**SUMMARY:** Dose-limiting side effects at each dose in early trials of irinotecan combined with S-1.

**NOTE:** The paper is about methods for dose-finding studies and uses these data as an example.

**DATA:** `dat.roever2022` in the R package [metadat](https://wviechtb.github.io/metadat/).
