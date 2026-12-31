---
title: 'Furukawa et al. (2019)'
subtitle: 'Optimal dose of selective serotonin reuptake inhibitors, venlafaxine, and mirtazapine in major depression: A systematic review and dose-response meta-analysis'
date: 2019/01/01
authors:
- 'Furukawa, T A'
- 'Cipriani, A'
- 'Cowen, P J'
- 'Leucht, S'
- 'Egger, M'
- 'Salanti, G'
journal: 'The Lancet Psychiatry'
paper_url: 'https://doi.org/10.1016/s2215-0366(19)30217-2'
data_url: 'https://rdrr.io/cran/MBNMAdose/man/ssri.html'
effect_size: 'Risk ratio'
count: 60
count_type: studies
tags:
- 'Medicine'
- 'Depression'
- 'Psychiatry'
- 'Dose-Response'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("MBNMAdose")
    data("ssri", package = "MBNMAdose")
    View(ssri)
  after:
  - 'To save it as a spreadsheet, run `write.csv(ssri, "ssri.csv")`.'
---

**SUMMARY:** Randomized trials comparing fixed doses of five SSRI antidepressants with placebo in adults with major depression, counting treatment responders.

**NOTE:** The dataset covers only the SSRI trials, not venlafaxine or mirtazapine.

**DATA:** `ssri` in the R package [MBNMAdose](https://rdrr.io/cran/MBNMAdose/man/ssri.html) (GPL).
