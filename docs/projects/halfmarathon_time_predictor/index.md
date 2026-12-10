# Half-marathon Time Predictor

## Overview

A Streamlit app that estimates your **half-marathon finish time**. Describe yourself in your own words, e.g. *"I'm a 35-year-old woman and I run 5 km in 27 minutes"*. An LLM (OpenAI) extracts your gender, age and 5 km time, and a machine learning model trained on almost 18,000 results from the Wrocław Half Marathon (2023–2024) predicts your finish time. The typical error is about 5 minutes. LLM calls are monitored with Langfuse. (Note: The app interface is in Polish.)

**Tech:** Python, pandas, PyCaret, scikit-learn, Streamlit, OpenAI API, Langfuse

## Deployment

The app was first deployed on **DigitalOcean**: App Platform ran the Streamlit app,
and Spaces (S3-compatible object storage) held versioned models with a `latest.json`
pointer, so a rollback was a one-line change.

When the free credits ran out, I **migrated it to Streamlit Community Cloud**:
backed up Spaces with a boto3 script, moved the production model into the repository,
and added a `host` field to Langfuse metadata to tell local and cloud traffic apart.
The DigitalOcean version is preserved under the git tag `digitalocean-final`.

[Live demo](https://halfmarathonpredictortool.streamlit.app/){ .md-button .md-button--primary target=_blank }
[Source code](https://github.com/Gosia-git13/Halfmarathon_Predictor_App){ .md-button target=_blank }

## Screenshots

![User description and extracted data](img/01_input_extracted_data.png){ loading=lazy }

![Predicted finish time](img/02_prediction.png){ loading=lazy }
