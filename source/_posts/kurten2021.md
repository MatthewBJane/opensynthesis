---
title: 'Kürten et al. (2021)'
subtitle: 'A Bayesian risk analysis for trisomy 21 in isolated choroid plexus cyst: Combining a prenatal database with a meta-analysis'
date: 2021/01/01
authors:
- 'Kürten, C'
- 'Knippel, A'
- 'Verde, P'
- 'Kozlowski, P'
journal: 'The Journal of Maternal-Fetal and Neonatal Medicine'
paper_url: 'https://doi.org/10.1080/14767058.2019.1622666'
data_url: 'https://rdrr.io/cran/jarbes/man/trisomy21.html'
effect_size: 'Proportion'
count: 22
count_type: studies
tags:
- 'Medicine'
- 'Obstetrics'
- 'Genetics'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("trisomy21", package = "jarbes")
    View(trisomy21)
  after:
  - 'To save it as a spreadsheet, run `write.csv(trisomy21, "trisomy21.csv")`.'
---

**SUMMARY:** Observational studies of fetuses with an isolated choroid plexus cyst, giving the number with trisomy 21.

**DATA:** `trisomy21` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/trisomy21.html) (GPL).
