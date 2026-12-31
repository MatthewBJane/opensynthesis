---
title: 'Weibel et al. (2020)'
subtitle: 'Drugs for preventing postoperative nausea and vomiting in adults after general anaesthesia: A network meta-analysis'
date: 2020/01/01
authors:
- 'Weibel, S'
- 'Rücker, G'
- 'Eberhart, L H J'
- 'Pace, N L'
- 'Hartl, H M'
- 'Jordan, O L'
- 'Mayer, D'
- 'Riemer, M'
- 'Schaefer, M S'
- 'Raj, D'
- 'Backhaus, I'
- 'Helf, A'
- 'Schlesinger, T'
- 'Kienbaum, P'
- 'Kranke, P'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd012859.pub2'
data_url: 'https://rdrr.io/cran/netdose/man/anesthesia.html'
effect_size: 'Risk ratio'
count: 199
count_type: studies
tags:
- 'Medicine'
- 'Surgery'
- 'Network Meta-Analysis'
- 'Dose-Response'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("netdose")
    data("anesthesia", package = "netdose")
    View(anesthesia)
  after:
  - 'To save it as a spreadsheet, run `write.csv(anesthesia, "anesthesia.csv")`.'
---

**SUMMARY:** Randomized trials of single antiemetic drugs at different doses in adults under general anesthesia, measuring vomiting within 24 hours after surgery.

**NOTE:** The dataset leaves out drug combinations and studies without dose data.

**DATA:** `anesthesia` in the R package [netdose](https://rdrr.io/cran/netdose/man/anesthesia.html) (GPL).
