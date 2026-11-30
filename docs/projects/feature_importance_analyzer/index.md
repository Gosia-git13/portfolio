# Feature Importance Analyzer

## Overview

A Streamlit app that shows **which factors matter most** in your data. Upload a CSV file and choose the column you want to predict. The app detects whether it is a classification or regression problem, trains and compares several models with PyCaret, ranks the most important features and explains the results in plain language. An optional AI report (OpenAI) is also available.

**Tech:** Python, pandas, PyCaret, scikit-learn, Streamlit, OpenAI API, Streamlit Community Cloud

[Live demo](https://feature-importance-analyzer-app-pc3epkqfuealnwxfm7i33v.streamlit.app){ .md-button .md-button--primary target=_blank }
[Source code](https://github.com/Gosia-git13/feature-importance-analyzer-app){ .md-button target=_blank }

## Screenshots

<!-- Zrzuty ekranu zapisz w docs/feature_importance_analyzer/img/ pod tymi nazwami -->

![Data upload and target column selection](img/01_upload_target.png){ loading=lazy }

![Feature importance chart](img/02_feature_importance.png){ loading=lazy }

![Plain-language summary](img/03_summary.png){ loading=lazy }
