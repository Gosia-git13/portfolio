# Data Science & AI Portfolio – Małgorzata Sarnecka

Source of my portfolio website: **[gosia-git13.github.io/portfolio](https://gosia-git13.github.io/portfolio/)**

The site presents machine learning apps, LLM-powered tools and exploratory data analyses I built in Python during the Data Science & AI programme at gotoit.pl (2026). Most projects come with a live demo and a link to their own source code repository.

## Projects

| Project | Type | Key tools |
|---|---|---|
| [Feature Importance Analyzer](https://gosia-git13.github.io/portfolio/projects/feature-importance-analyzer/) | ML app | PyCaret, OpenAI API, Streamlit |
| [Half-marathon Time Predictor](https://gosia-git13.github.io/portfolio/projects/halfmarathon-time-predictor/) | ML app | PyCaret, OpenAI API, Langfuse, Streamlit |
| [Voice Notes Search](https://gosia-git13.github.io/portfolio/projects/voice-notes-search/) [PL] | AI app | OpenAI API, Qdrant, Streamlit |
| [Welcome Survey EDA](https://gosia-git13.github.io/portfolio/projects/welcome-survey-eda/) | EDA | pandas, Plotly, Streamlit |
| [Iris EDA](https://gosia-git13.github.io/portfolio/projects/iris-eda/) [PL] | EDA | pandas, seaborn, Jupyter |
| [Titanic EDA](https://gosia-git13.github.io/portfolio/projects/titanic-eda/) | EDA + data cleaning | pandas, seaborn, Jupyter |

`[PL]` marks projects whose app or notebook is in Polish.

## Built with

- [MkDocs](https://www.mkdocs.org/) with the [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) theme
- A small template override for Open Graph link previews (`overrides/main.html`)
- Custom CSS and JavaScript for project cards, contact buttons and external links
- Hosted on GitHub Pages

## Repository structure

```
.
├── mkdocs.yml              # site configuration and navigation
├── docs/
│   ├── index.md            # home page
│   ├── projects/<name>/    # one folder per project: index.md + img/ (apps) or .ipynb/.html (analyses)
│   ├── assets/             # favicon and social preview card
│   ├── stylesheets/extra.css
│   └── javascripts/        # external_links.js, home_link.js
└── overrides/main.html     # Open Graph / social meta tags
```

## Running locally

Requires Python 3.9+.

```bash
pip install mkdocs-material
mkdocs serve
```

Then open http://127.0.0.1:8000.

## Deploying

Build the site and publish it to the `gh-pages` branch:

```bash
mkdocs gh-deploy
```

## Adding a project

1. Create `docs/projects/<project_name>/index.md`.
   - For an app, add an `img/` folder for screenshots.
   - For a data analysis, add the notebook (`.ipynb`) or its HTML export.
2. Add the page to the `nav` section in `mkdocs.yml`.
3. Optionally add a card for it under **Featured Projects** in `docs/index.md`.

## Contact

- LinkedIn: [malgorzatasarnecka](https://www.linkedin.com/in/malgorzatasarnecka)
- GitHub: [Gosia-git13](https://github.com/Gosia-git13)
