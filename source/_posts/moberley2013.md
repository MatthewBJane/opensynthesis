---
title: 'Moberley et al. (2013)'
subtitle: 'Vaccines for preventing pneumococcal infection in adults'
date: 2013/01/01
authors:
- 'Moberley, S'
- 'Holden, J'
- 'Tatham, D P'
- 'Andrews, R M'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd000422.pub3'
data_url: 'https://rdrr.io/cran/jarbes/man/ppvcap.html'
effect_size: 'Odds ratio'
count: 16
count_type: studies
tags:
- 'Medicine'
- 'Vaccines'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("ppvcap", package = "jarbes")
    View(ppvcap)
  after:
  - 'To save it as a spreadsheet, run `write.csv(ppvcap, "ppvcap.csv")`.'
---

**SUMMARY:** Randomized trials of pneumococcal polysaccharide vaccine in adults, with cases of community-acquired pneumonia per group.

**NOTE:** The dataset covers only the 16 trials with community-acquired pneumonia as outcome.

**DATA:** `ppvcap` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/ppvcap.html) (GPL).
