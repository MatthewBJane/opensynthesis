---
title: 'Nishimura et al. (2007)'
subtitle: 'Meta-analysis: Diagnostic accuracy of anti–cyclic citrullinated peptide antibody and rheumatoid factor for rheumatoid arthritis'
date: 2007/01/01
authors:
- 'Nishimura, K'
- 'Sugiyama, D'
- 'Kogata, Y'
- 'Tsuji, G'
- 'Nakazawa, T'
- 'Kawano, S'
- 'Saigo, K'
- 'Morinobu, A'
- 'Koshiba, M'
- 'Kuntz, K M'
- 'Kamae, I'
- 'Kumagai, S'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/0003-4819-146-11-200706050-00008'
data_url: 'https://rdrr.io/cran/CopulaREMADA/man/arthritis.html'
effect_size: 'Sensitivity and specificity'
count: 22
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Rheumatology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("CopulaREMADA")
    data("arthritis", package = "CopulaREMADA")
    View(arthritis)
  after:
  - 'To save it as a spreadsheet, run `write.csv(arthritis, "arthritis.csv")`.'
---

**SUMMARY:** Studies testing both rheumatoid factor and anti-CCP2 antibody for diagnosing rheumatoid arthritis.

**NOTE:** The dataset includes only studies that assessed both tests.

**DATA:** `arthritis` in the R package [CopulaREMADA](https://rdrr.io/cran/CopulaREMADA/man/arthritis.html) (GPL).
