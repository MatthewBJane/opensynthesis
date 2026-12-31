---
title: 'Serghiou et al. (2016)'
subtitle: 'Field-wide meta-analyses of observational associations can map selective availability of risk factors and the impact of model specifications'
date: 2016/01/01
authors:
- 'Serghiou, S'
- 'Patel, C J'
- 'Tan, Y Y'
- 'Koay, P'
- 'Ioannidis, J P A'
journal: 'Journal of Clinical Epidemiology'
paper_url: 'https://doi.org/10.1016/j.jclinepi.2015.09.004'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.pte.html'
effect_size: 'Odds ratio'
count: 29
count_type: studies
tags:
- 'Medicine'
- 'Epidemiology'
- 'Observational'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.pte", package = "altmeta")
    str(dat.pte)
  after:
  - '`dat.pte` is a list with several parts. Type `dat.pte$` and pick one to open it.'
---

**SUMMARY:** Observational studies of eight possible risk factors for pterygium, an eye growth, such as outdoor work, smoking and sunglasses use.

**NOTE:** Many cells are empty because each study covers only some of the 8 risk factors.

**DATA:** `dat.pte` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.pte.html) (GPL).
