# Half-marathon Time Predictor

## Overview

A Streamlit app that estimates your **half-marathon finish time**. Describe yourself in your own words, e.g. *"I'm a 35-year-old woman and I run 5 km in 27 minutes"*. An LLM (OpenAI) extracts your gender, age and 5 km time, and a machine learning model trained on almost 18,000 results from the Wrocław Half Marathon (2023–2024) predicts your finish time. The typical error is about 5 minutes. LLM calls are monitored with Langfuse. (Note: The app interface is in Polish.)

**Tech:** Python, pandas, PyCaret, scikit-learn, Streamlit, OpenAI API, Langfuse, DigitalOcean (App Platform, Spaces)

[Live demo](https://halfmarathon-predictor-app-c82zy.ondigitalocean.app){ .md-button .md-button--primary target=_blank }
[Source code](https://github.com/Gosia-git13/Halfmarathon_Predictor_App){ .md-button target=_blank }

## Screenshots

<!-- Zrzuty ekranu zapisz w docs/halfmarathon_time_predictor/img/ pod tymi nazwami -->

![User description and extracted data](img/01_input_extracted_data.png){ loading=lazy }

![Predicted finish time](img/02_prediction.png){ loading=lazy }
