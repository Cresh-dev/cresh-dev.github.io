---
layout: default
title: Progetti
permalink: /progetti/
---

<section class="intestazione">
  <h1>Progetti</h1>
  <p class="sommario">Progetti personali e di studio. Gli appunti universitari sono nella <a href="{{ '/#appunti' | relative_url }}">home</a>.</p>
</section>

<div class="mosaico">
  {%- for p in site.data.progetti %}
  <a class="tassello tassello-progetto" href="{% if p.link_sito %}{{ p.link_sito }}{% else %}{{ p.link_repo }}{% endif %}">
    <div class="tassello-testo">
      <h2>{{ p.titolo }}</h2>
      <p>{{ p.descrizione }}</p>
    </div>
    {%- if p.titolo == "Coin Flip Simulator" %}
    <div class="tassello-visual">{% include visual/monete.html %}</div>
    {%- endif %}
  </a>
  {%- endfor %}
</div>
