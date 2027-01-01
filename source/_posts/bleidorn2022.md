---
title: 'Bleidorn et al. (2022)'
subtitle: 'Personality stability and change: A meta-analysis of longitudinal studies'
date: 2022/01/01
authors:
- 'Bleidorn, W'
- 'Schwaba, T'
- 'Zheng, A'
- 'Hopwood, C J'
- 'Sosa, S S'
- 'Roberts, B W'
- 'Briley, D A'
journal: 'Psychological Bulletin'
paper_url: 'https://doi.org/10.1037/bul0000365'
data_url: 'https://www.rdocumentation.org/packages/jarbes/versions/2.5.0/topics/personality'
effect_size: 'Correlation'
count: 52
count_type: studies
tags:
- 'Psychology'
- 'Personality'
- 'Longitudinal'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("personality", package = "jarbes")
    View(personality)
  after:
  - 'To save it as a spreadsheet, run `write.csv(personality, "personality.csv")`.'
---

**SUMMARY:** Longitudinal studies that measured personality traits at two time points, with the correlation and mean scores across them.

**NOTE:** The package data cover 52 studies, only part of the paper's data.

**DATA:** `personality` in the R package [jarbes](https://www.rdocumentation.org/packages/jarbes/versions/2.5.0/topics/personality) (GPL).
