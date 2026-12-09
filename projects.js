---
# This file is generated automatically from the files in _projects/.
# Don't edit it — add or edit a project file instead.
---
const PROJECTS = [
{% assign projects = site.projects | sort: "order" %}{% for p in projects %}{% include project-images.html %}  {
    title: {{ p.title | jsonify }},
    category: {{ p.category | jsonify }},
    year: {{ p.year | append: "" | jsonify }},
    image: {{ p.card_image | default: pi_cover | jsonify }},
    description: {{ p.card_text | default: p.summary | strip_html | jsonify }},
    link: {{ p.url | remove_first: "/" | jsonify }}
  },
{% endfor %}{% if site.show_coming_soon %}  {
    title: "COMING SOON",
    category: "...",
    year: "...",
    image: "image/COMINGSOON.png",
    description: "...",
    link: ""
  }
{% endif %}];
