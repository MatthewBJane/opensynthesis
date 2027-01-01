---
title: 'Roberge et al. (2017)'
subtitle: 'The role of aspirin dose on the prevention of preeclampsia and fetal growth restriction: Systematic review and meta-analysis'
date: 2017/01/01
authors:
- 'Roberge, S'
- 'Nicolaides, K'
- 'Demers, S'
- 'Hyett, J'
- 'Chaillet, N'
- 'Bujold, E'
journal: 'American Journal of Obstetrics and Gynecology'
paper_url: 'https://doi.org/10.1016/j.ajog.2016.09.076'
data_url: 'https://rdrr.io/cran/bayesmeta/man/RobergeEtAl2017.html'
effect_size: 'Risk ratio'
count: 45
count_type: studies
tags:
- 'Medicine'
- 'Obstetrics'
- 'Dose-Response'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("bayesmeta")
    data("RobergeEtAl2017", package = "bayesmeta")
    View(RobergeEtAl2017)
  after:
  - 'To save it as a spreadsheet, run `write.csv(RobergeEtAl2017, "RobergeEtAl2017.csv")`.'
---

**SUMMARY:** Randomized trials of daily aspirin versus placebo or no treatment in pregnancy, measuring preeclampsia and fetal growth restriction.

**NOTE:** The dataset has event counts per group, not effect sizes; severe preeclampsia is not included.

**DATA:** `RobergeEtAl2017` in the R package [bayesmeta](https://rdrr.io/cran/bayesmeta/man/RobergeEtAl2017.html) (GPL).
