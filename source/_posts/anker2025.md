---
title: 'Anker et al. (2025)'
subtitle: 'Systematic review and meta-analysis of intravenous iron therapy for patients with heart failure and iron deficiency'
date: 2025/01/01
authors:
- 'Anker, S D'
- 'Karakas, M'
- 'Mentz, R J'
- 'Ponikowski, P'
- 'Butler, J'
- 'Khan, M S'
- 'Talha, K M'
- 'Kalra, P R'
- 'Hernandez, A F'
- 'Mulder, H'
- 'Rockhold, F W'
- 'Placzek, M'
- 'Röver, C'
- 'Cleland, J G F'
- 'Friede, T'
journal: 'Nature Medicine'
paper_url: 'https://doi.org/10.1038/s41591-025-03671-1'
data_url: https://wviechtb.github.io/metadat/reference/dat.anker2025.html
effect_size: 'Risk ratio'
count: 6
count_type: studies
tags:
- Medicine
- Cardiology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.anker2025", package = "metadat")
    View(dat.anker2025)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.anker2025, "dat.anker2025.csv")`.'
---

**SUMMARY:** Placebo-controlled trials of intravenous iron for heart failure with iron deficiency, with effects overall and separately for women and men.

**DATA:** `dat.anker2025` in the R package [metadat](https://wviechtb.github.io/metadat/).
