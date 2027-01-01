---
title: 'Maldonado et al. (2020)'
subtitle: 'Age differences in the subcomponents of executive functioning'
date: 2020/01/01
authors:
- 'Maldonado, T'
- 'Orr, J M'
- 'Goen, J R M'
- 'Bernard, J A'
journal: 'The Journals of Gerontology: Series B'
paper_url: 'https://doi.org/10.1093/geronb/gbaa005'
data_url: 'https://rdrr.io/cran/psymetadata/man/maldonado2020.html'
effect_size: 'Standardized mean difference'
count: 431
count_type: studies
tags:
- 'Psychology'
- 'Executive Functions'
- 'Geriatrics'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("maldonado2020", package = "psymetadata")
    View(maldonado2020)
  after:
  - 'To save it as a spreadsheet, run `write.csv(maldonado2020, "maldonado2020.csv")`.'
---

**SUMMARY:** Studies comparing younger and older adults on tasks of inhibition, set shifting, updating, and overall executive functioning.

**NOTE:** The package page counts 431 studies in the 1,268 rows; the paper reports 401 articles. The original file (Supplementary Table 2.csv, CC0) is at https://osf.io/z4vga/.

**DATA:** `maldonado2020` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/maldonado2020.html) (GPL).
