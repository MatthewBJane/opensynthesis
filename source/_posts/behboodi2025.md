---
title: 'Behboodi et al. (2025)'
subtitle: 'Trends over time in cognitive outcomes of children born very preterm: A systematic review and meta-analysis'
date: 2025/01/01
authors:
- 'Behboodi, S'
- 'Chaimani, A'
- 'Benhammou, V'
- 'Twilhaar, E S'
- 'Johnson, S'
- 'Zeitlin, J'
- 'Sentenac, M'
journal: 'JAMA Pediatrics'
paper_url: 'https://doi.org/10.1001/jamapediatrics.2025.2221'
data_url: 'https://www.rdocumentation.org/packages/jarbes/versions/2.5.0/topics/preterm'
effect_size: 'Standardized mean difference'
count: 61
count_type: studies
tags:
- 'Medicine'
- 'Children'
- 'Cognitive Development'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("preterm", package = "jarbes")
    View(preterm)
  after:
  - 'To save it as a spreadsheet, run `write.csv(preterm, "preterm.csv")`.'
---

**SUMMARY:** Cohort studies comparing IQ scores of children born very preterm with those of children born at term.

**NOTE:** The package data have 61 rows, matching the main analysis of cohorts tested at age 4 to 7.

**DATA:** `preterm` in the R package [jarbes](https://www.rdocumentation.org/packages/jarbes/versions/2.5.0/topics/preterm) (GPL).
