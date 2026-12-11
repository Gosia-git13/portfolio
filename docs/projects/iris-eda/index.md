# Iris Dataset — Exploratory Data Analysis

## Overview

An in-depth Exploratory Data Analysis of the Iris dataset — a classic benchmark in data science, statistics, and machine learning. This project walks through data quality assessment, univariate and multivariate analysis, and feature relationships. Delivered as a structured analytical report. (Note: The report itself is written in Polish.)

**Tech:** Python, pandas, NumPy, Matplotlib, seaborn, Jupyter Notebook

<a href="iris-slides.html" class="md-button md-button--primary" target="_blank">View slides</a>
<a href="iris.ipynb" class="md-button" download>Download notebook</a>

## Report

<iframe
    id="content"
    src="iris-article.html"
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
