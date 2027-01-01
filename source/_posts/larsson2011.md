---
title: 'Larsson and Orsini (2011)'
subtitle: 'Coffee consumption and risk of stroke: A dose-response meta-analysis of prospective studies'
date: 2011/01/01
authors:
- 'Larsson, S C'
- 'Orsini, N'
journal: 'American Journal of Epidemiology'
paper_url: 'https://doi.org/10.1093/aje/kwr226'
data_url: 'https://rdrr.io/cran/dosresmeta/man/coffee_stroke.html'
effect_size: 'Risk ratio'
count: 11
count_type: studies
tags:
- 'Medicine'
- 'Epidemiology'
- 'Dose-Response'
- 'Neurology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("dosresmeta")
    data("coffee_stroke", package = "dosresmeta")
    View(coffee_stroke)
  after:
  - 'To save it as a spreadsheet, run `write.csv(coffee_stroke, "coffee_stroke.csv")`.'
---

**SUMMARY:** Prospective studies reporting the relative risk of stroke at different levels of coffee consumption.

**NOTE:** The file has 68 rows, one per exposure level.

**DATA:** `coffee_stroke` in the R package [dosresmeta](https://rdrr.io/cran/dosresmeta/man/coffee_stroke.html) (GPL).
