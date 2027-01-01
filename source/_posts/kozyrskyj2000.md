---
title: 'Kozyrskyj et al. (2000)'
subtitle: 'Short-course antibiotics for acute otitis media'
date: 2000/01/01
authors:
- 'Kozyrskyj, A'
- 'Klassen, T P'
- 'Moffatt, M'
- 'Harvey, K'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd001095'
data_url: 'https://rdrr.io/cran/ra4bayesmeta/man/aom.html'
effect_size: 'Odds ratio'
count: 5
count_type: studies
tags:
- 'Medicine'
- 'Children'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("ra4bayesmeta")
    data("aom", package = "ra4bayesmeta")
    View(aom)
  after:
  - 'To save it as a spreadsheet, run `write.csv(aom, "aom.csv")`.'
---

**SUMMARY:** Trials comparing short and long antibiotic courses for acute middle ear infection in children, measuring treatment failure at 8 to 19 days.

**NOTE:** The documentation warns that one arm of one study was included twice.

**DATA:** `aom` in the R package [ra4bayesmeta](https://rdrr.io/cran/ra4bayesmeta/man/aom.html) (GPL).
