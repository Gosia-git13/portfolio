# Voice Notes Search

## Overview

A Streamlit app for **voice notes with semantic search**. Record a note in the browser, and OpenAI Whisper turns it into text, which you can edit and save. Each note is converted into an embedding (a numerical representation of its meaning) and stored in a Qdrant vector database. That makes search work **by meaning, not exact words**: searching for *"shopping"* can also find a note that says *"buy milk and bread"*. Each result shows a similarity score. (Note: The app interface is in Polish.)

!!! info "Before you try it"
    The app requires your own OpenAI API key, which is not stored. Notes are saved in a shared demo database, so please don't record anything private.

**Tech:** Python, OpenAI API (Whisper, embeddings), Qdrant, Streamlit, Streamlit Community Cloud

[Live demo](https://voice-notes-search.streamlit.app/){ .md-button .md-button--primary target=_blank }
[Source code](https://github.com/Gosia-git13/voice-notes-search){ .md-button target=_blank }

## Screenshots

![Recording and transcribing a voice note](img/01_record_transcribe.png){ loading=lazy }

![Semantic search results with similarity scores](img/02_search.png){ loading=lazy }
