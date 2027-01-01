---
title: 'Nowbar et al. (2014)'
subtitle: 'Discrepancies in autologous bone marrow stem cell trials and enhancement of ejection fraction (DAMASCENE): Weighted regression and meta-analysis'
date: 2014/01/01
authors:
- 'Nowbar, A N'
- 'Mielewczik, M'
- 'Karavassilis, M'
- 'Dehbi, H M'
- 'Shun-Shin, M J'
- 'Jones, S'
- 'Howard, J P'
- 'Cole, G D'
- 'Francis, D P'
- 'DAMASCENE writing group'
journal: 'BMJ'
paper_url: 'https://doi.org/10.1136/bmj.g2688'
data_url: 'https://rdrr.io/cran/jarbes/man/stemcells.html'
effect_size: 'Mean difference'
count: 31
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("stemcells", package = "jarbes")
    View(stemcells)
  after:
  - 'To save it as a spreadsheet, run `write.csv(stemcells, "stemcells.csv")`.'
---

**SUMMARY:** Randomized trials of bone marrow stem cells for heart disease, recording change in left ventricular ejection fraction and discrepancies in the trial reports.

**NOTE:** The dataset holds the 31 trials in the paper's formal meta-analysis; the paper reviewed 49.

**DATA:** `stemcells` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/stemcells.html) (GPL).
