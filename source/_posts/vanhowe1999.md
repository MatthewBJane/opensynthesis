---
title: 'Van Howe (1999)'
subtitle: 'Circumcision and HIV infection: Review of the literature and meta-analysis'
date: 1999/01/01
authors:
- 'Van Howe, R S'
journal: 'International Journal of STD and AIDS'
paper_url: 'https://doi.org/10.1258/0956462991913015'
data_url: https://wviechtb.github.io/metadat/reference/dat.vanhowe1999.html
effect_size: 'Odds ratio'
count: 33
count_type: studies
tags:
- Medicine
- Epidemiology
- HIV
- Observational
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.vanhowe1999", package = "metadat")
    View(dat.vanhowe1999)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.vanhowe1999, "dat.vanhowe1999.csv")`.'
---

**SUMMARY:** Studies of male circumcision and HIV infection, with counts for each group.

**NOTE:** The paper's abstract reports 29 articles. The dataset holds 33 studies. The paper pooled raw counts across studies, which was later criticized. The dataset is often used to show why that misleads.

**DATA:** `dat.vanhowe1999` in the R package [metadat](https://wviechtb.github.io/metadat/).
