---
title: 'Bangert-Drowns et al. (2004)'
subtitle: 'The effects of school-based writing-to-learn interventions on academic achievement: A meta-analysis'
permalink: bangert-drowns-hurley-and-wilkinson-2004/
date: 2004/01/01
authors:
- 'Bangert-Drowns, R L'
- 'Hurley, M M'
- 'Wilkinson, B'
journal: 'Review of Educational Research'
paper_url: 'https://doi.org/10.3102/00346543074001029'
data_url: https://wviechtb.github.io/metadat/reference/dat.bangertdrowns2004.html
effect_size: 'Standardized mean difference'
count: 48
count_type: studies
tags:
- Education
- Writing
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.bangertdrowns2004", package = "metadat")
    View(dat.bangertdrowns2004)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.bangertdrowns2004, "dat.bangertdrowns2004.csv")`.'
---

**SUMMARY:** School programs that add writing tasks to teaching, compared with conventional instruction on academic achievement.

**DATA:** `dat.bangertdrowns2004` in the R package [metadat](https://wviechtb.github.io/metadat/).
