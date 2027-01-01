---
title: 'Crowther et al. (2003)'
subtitle: 'Phenobarbital prior to preterm birth for preventing neonatal periventricular haemorrhage'
date: 2003/01/01
authors:
- 'Crowther, C A'
- 'Crosby, D D'
- 'Henderson-Smart, D J'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd000164'
data_url: 'https://rdrr.io/cran/metasens/man/Crowther2003.html'
effect_size: 'Risk ratio'
count: 9
count_type: studies
tags:
- 'Medicine'
- 'Obstetrics'
- 'Infants'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metasens")
    data("Crowther2003", package = "metasens")
    View(Crowther2003)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Crowther2003, "Crowther2003.csv")`.'
---

**SUMMARY:** Randomized trials of phenobarbital given to women before very preterm birth, measuring periventricular hemorrhage in their infants.

**NOTE:** The package page is mistitled 'Aspirin after Myocardial Infarction'. A newer version of the review was published in 2010.

**DATA:** `Crowther2003` in the R package [metasens](https://rdrr.io/cran/metasens/man/Crowther2003.html) (GPL).
