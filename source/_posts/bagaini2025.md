---
title: 'Bagaïni et al. (2025)'
subtitle: 'A systematic review and meta-analyses of the temporal stability and convergent validity of risk preference measures'
date: 2025/01/01
authors:
- 'Bagaïni, A'
- 'Liu, Y'
- 'Kapoor, M'
- 'Son, G'
- 'Bürkner, P C'
- 'Tisdall, L'
- 'Mata, R'
journal: 'Nature Human Behaviour'
paper_url: 'https://doi.org/10.1038/s41562-024-02085-2'
data_url: 'https://osf.io/5kzgd/'
effect_size: 'Correlation'
count: 33
count_type: studies
tags:
- 'Psychology'
- 'Decision Making'
- 'Longitudinal'
- 'Individual Participant Data'
download:
  steps:
  - 'Under Files, open the GitHub storage, then `analysis` and `output`.'
  - 'Open `convergent_val` or `temp_stability` and download the file you need.'
  - 'Open `.rds` files in R with `readRDS()`.'
  files:
  - name: '`convergent_val` files starting `cor_mat_`'
    about: 'Correlations between different risk preference measures'
  - name: '`temp_stability` files ending `.rds`'
    about: 'Fitted R models of temporal stability'
  - name: '`main_data_files_codebook.xlsx`'
    about: 'Codebook for the main data files'
---

**SUMMARY:** Longitudinal panels with repeated measures of risk preference, giving test-retest correlations and correlations between different measures.

**NOTE:** The count is longitudinal panels. The files hold computed correlations, not the raw panel responses.

**DATA:** Data on OSF (CC BY 4.0).
