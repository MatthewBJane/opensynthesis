---
title: 'Mattioni Maturana et al. (2021)'
subtitle: 'Effectiveness of HIIE versus MICT in improving cardiometabolic risk factors in health and disease: A meta-analysis'
date: 2021/01/01
authors:
- 'Mattioni Maturana, F'
- 'Martus, P'
- 'Zipfel, S'
- 'Nieß, A M'
journal: 'Medicine and Science in Sports and Exercise'
paper_url: 'https://doi.org/10.1249/mss.0000000000002506'
data_url: 'https://rdrr.io/cran/metabolic/man/metabolic_meta.html'
effect_size: 'Standardized mean difference'
count: 55
count_type: studies
tags:
- 'Medicine'
- 'Sport'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metabolic")
    data("metabolic_meta", package = "metabolic")
    View(metabolic_meta)
  after:
  - 'To save it as a spreadsheet, run `write.csv(metabolic_meta, "metabolic_meta.csv")`.'
---

**SUMMARY:** Studies comparing high-intensity interval exercise with moderate-intensity continuous training on fitness, body composition, blood pressure, blood lipids and glucose metabolism.

**NOTE:** The file has 391 rows covering 16 endpoints.

**DATA:** `metabolic_meta` in the R package [metabolic](https://rdrr.io/cran/metabolic/man/metabolic_meta.html) (CC0).
