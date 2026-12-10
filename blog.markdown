---
layout: page
title: Blog
permalink: /blog/
intro: Longer notes, experiments, and write-ups.
sidebar_sections:
  - label: All posts
    url: "#all-posts"
---

## All posts

<div class="filter-bar" data-filter-bar role="group" aria-label="Filter by category" hidden></div>

<div class="content-list">
  {% for item in site.posts %}
  {% if item.content_type == nil or item.content_type == 'blog' %}
  <article class="content-list-item" data-categories="{{ item.categories | join: '|' }}">
    <p class="post-meta">Blog{% if item.categories %} · {{ item.categories | join: ', ' }}{% endif %}</p>
    <h2><a href="{{ item.url | relative_url }}">{{ item.title }}</a></h2>
    {% if item.excerpt %}
    <p>{{ item.excerpt | strip_html | truncatewords: 28 }}</p>
    {% endif %}
  </article>
  {% endif %}
  {% endfor %}
</div>
