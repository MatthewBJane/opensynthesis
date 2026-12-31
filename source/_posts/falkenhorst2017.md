---
title: 'Falkenhorst et al. (2017)'
subtitle: 'Effectiveness of the 23-valent pneumococcal polysaccharide vaccine (PPV23) against pneumococcal disease in the elderly: Systematic review and meta-analysis'
date: 2017/01/01
authors:
- 'Falkenhorst, G'
- 'Remschmidt, C'
- 'Harder, T'
- 'Hummers-Pradier, E'
- 'Wichmann, O'
- 'Bogdan, C'
journal: 'PLOS ONE'
paper_url: 'https://doi.org/10.1371/journal.pone.0169368'
data_url: 'https://rdrr.io/cran/jarbes/man/ppvipd.html'
effect_size: 'Odds ratio'
count: 11
count_type: studies
tags:
- 'Medicine'
- 'Vaccines'
- 'Geriatrics'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("ppvipd", package = "jarbes")
    View(ppvipd)
  after:
  - 'To save it as a spreadsheet, run `write.csv(ppvipd, "ppvipd.csv")`.'
---

**SUMMARY:** Trials, cohort and case-control studies of the PPV23 vaccine in older adults, with the odds of invasive pneumococcal disease.

**NOTE:** The dataset covers invasive pneumococcal disease only and stores log odds ratios; the paper reports vaccine effectiveness in percent.

**DATA:** `ppvipd` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/ppvipd.html) (GPL).
