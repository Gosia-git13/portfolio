# Titanic — Exploratory Data Analysis

## Overview

**What affected survival on the Titanic?** This EDA explores data on **1,309 passengers** to find which factors – sex, ticket class, age, family size, fare and port of embarkation – were associated with a higher chance of survival. The analysis covers data quality checks, handling missing values (e.g. imputing age by ticket class) and univariate and multivariate analysis.

**Key findings:**

- **Sex:** women were far more likely to survive – 72.7% of women vs. 19.1% of men.
- **Ticket class:** survival fell from 61.9% in 1st class to 25.5% in 3rd class.
- **Age:** children aged 0–12 had the highest survival rate of all age groups (57.4%).

**Tech:** Python, pandas, NumPy, Matplotlib, seaborn, Jupyter Notebook

<a href="titanic_slides.slides.html" class="md-button md-button--primary" target="_blank">View slides</a>
<a href="titanic.ipynb" class="md-button" download>Download notebook</a>

## Report

<iframe
    id="content"
    src="titanic_article.html"
    width="100%"
    style="border:1px solid black;overflow:hidden;"
></iframe>
<script>
function resizeIframeToFitContent(iframe) {
    iframe.style.height = (iframe.contentWindow.document.documentElement.scrollHeight + 50) + "px";
    iframe.contentDocument.body.style["overflow"] = 'hidden';
}
window.addEventListener('load', function() {
    var iframe = document.getElementById('content');
    resizeIframeToFitContent(iframe);
});
window.addEventListener('resize', function() {
    var iframe = document.getElementById('content');
    resizeIframeToFitContent(iframe);
});
</script>
