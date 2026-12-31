---
title: 'Wagenmakers et al. (2016)'
subtitle: 'Registered replication report: Strack, Martin, & Stepper (1988)'
date: 2016/01/01
authors:
- 'Wagenmakers, E-J'
- 'Beek, T'
- 'Dijkhoff, L'
- 'Gronau, Q F'
- 'Acosta, A'
- 'Adams, R B'
- 'Albohn, D N'
- 'Allard, E S'
- 'Benning, S D'
- 'Blouin-Hudon, E-M'
- 'Bulnes, L C'
- 'Caldwell, T L'
- 'Calin-Jageman, R J'
- 'Capaldi, C A'
- 'Carfagno, N S'
- 'Chasten, K T'
- 'Cleeremans, A'
- 'Connell, L'
- 'DeCicco, J M'
- 'Dijkstra, K'
- 'Fischer, A H'
- 'Foroni, F'
- 'Hess, U'
- 'Holmes, K J'
- 'Jones, J L H'
- 'Klein, O'
- 'Koch, C'
- 'Korb, S'
- 'Lewinski, P'
- 'Liao, J D'
- 'Lund, S'
- 'Lupianez, J'
- 'Lynott, D'
- 'Nance, C N'
- 'Oosterwijk, S'
- 'Ozdoğru, A A'
- 'Pacheco-Unguetti, A P'
- 'Pearson, B'
- 'Powis, C'
- 'Riding, S'
- 'Roberts, T-A'
- 'Rumiati, R I'
- 'Senden, M'
- 'Shea-Shumsky, N B'
- 'Sobocko, K'
- 'Soto, J A'
- 'Steiner, T G'
- 'Talarico, J M'
- 'van Allen, Z M'
- 'Vandekerckhove, M'
- 'Wainwright, B'
- 'Wayand, J F'
- 'Zeelenberg, R'
- 'Zetzer, E E'
- 'Zwaan, R A'
journal: 'Perspectives on Psychological Science'
paper_url: 'https://doi.org/10.1177/1745691616674458'
data_url: 'https://rdrr.io/cran/metaBMA/man/facial_feedback.html'
effect_size: 'Mean difference'
count: 17
count_type: studies
tags:
- 'Psychology'
- 'Emotional Cognition'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaBMA")
    data("facial_feedback", package = "metaBMA")
    View(facial_feedback)
  after:
  - 'To save it as a spreadsheet, run `write.csv(facial_feedback, "facial_feedback.csv")`.'
---

**SUMMARY:** Direct replications by independent laboratories testing whether holding a pen in a smiling or pouting position changes how funny cartoons seem.

**NOTE:** The file gives Cohen's d and its standard error, while the paper pools raw differences on the rating scale.

**DATA:** `facial_feedback` in the R package [metaBMA](https://rdrr.io/cran/metaBMA/man/facial_feedback.html) (GPL).
