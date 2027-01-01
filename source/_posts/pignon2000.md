---
title: 'Pignon et al. (2000)'
subtitle: 'Chemotherapy added to locoregional treatment for head and neck squamous-cell carcinoma: Three meta-analyses of updated individual data'
date: 2000/01/01
authors:
- 'Pignon, J P'
- 'Bourhis, J'
- 'Domenge, C'
- 'Designe, L'
journal: 'The Lancet'
paper_url: 'https://doi.org/10.1016/S0140-6736(00)90011-4'
data_url: https://wviechtb.github.io/metadat/reference/dat.pignon2000.html
effect_size: 'Hazard ratio'
count: 65
count_type: studies
tags:
- Medicine
- Oncology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.pignon2000", package = "metadat")
    View(dat.pignon2000)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.pignon2000, "dat.pignon2000.csv")`.'
---

**SUMMARY:** Trials of adding chemotherapy to local treatment for head and neck cancer, with deaths.

**NOTE:** The paper's abstract reports 63 trials in the main analysis. The dataset holds 65 studies.

**DATA:** `dat.pignon2000` in the R package [metadat](https://wviechtb.github.io/metadat/).
