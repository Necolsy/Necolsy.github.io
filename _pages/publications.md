---
layout: page
permalink: /publications/
title: Publications
description: Experiments, computational fluid dynamics, and AI for environmental systems — with a detour into games and human experience.
nav: true
nav_order: 1
---

<!-- _pages/publications.md -->

[Google Scholar](https://scholar.google.com/citations?user=tbNGYBQAAAAJ&hl=en), December 2026: **280+** citations, **h-index 7**, **i10-index 6**

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

<h2>First-author publications</h2>

{% bibliography --query @*[first_author=true]* %}

<h2>Co-authored publications</h2>

Papers on which I contributed as a co-author.

{% bibliography --query @*[first_author=false]* %}

</div>
