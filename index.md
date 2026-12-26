---
layout: default
title: Home
permalink: /
---

{%- assign totale = 0 %}{% for corso in site.data.corsi %}{% assign totale = totale | plus: corso.note %}{% endfor %}
<section class="apertura">
  <div class="apertura-testo">
    <img class="avatar" src="{{ '/assets/img/avatar.webp' | relative_url }}" alt="Foto di Alessio Crescenzio" width="72" height="72">
    <h1>Ciao, sono Alessio</h1>
    <p class="sommario">Studente magistrale di Ingegneria Informatica (Cybersecurity &amp; Cloud) al Politecnico di Bari. Pubblico i miei appunti universitari in open source, perché siano utili a chiunque.</p>
    <p class="collegamenti"><a href="https://github.com/{{ site.github_username }}">GitHub</a><a href="https://www.linkedin.com/in/{{ site.linkedin_username }}">LinkedIn</a></p>
  </div>
  <form class="ricerca" role="search" id="ricerca" hidden>
    <label for="q">Cerca in tutti i corsi</label>
    <div class="ricerca-campo">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>
      <input id="q" type="search" placeholder="{{ totale }} note" autocomplete="off" spellcheck="false">
    </div>
    <div class="spunti" id="spunti">
      <p>Per iniziare</p>
      <button type="button">Kerberos</button><button type="button">Docker</button><button type="button">SQL injection</button><button type="button">RSA</button><button type="button">Metasploit</button>
    </div>
    <p class="ricerca-stato" id="stato" role="status"></p>
    <ul class="risultati" id="risultati"></ul>
  </form>
</section>

<section id="appunti" aria-labelledby="appunti-titolo">
  <div class="testata">
    <h2 id="appunti-titolo">Appunti universitari</h2>
    <p>{{ site.data.corsi | size }} corsi, {{ totale }} note</p>
  </div>
  <div class="mosaico">
    {%- for corso in site.data.corsi %}
    <a class="tassello tassello-{{ corso.sigla | downcase }}" href="https://cresh-dev.github.io/{{ corso.repo }}/" data-repo="{{ corso.repo }}" data-sigla="{{ corso.sigla }}">
      <div class="tassello-testo">
        <h3>{{ corso.titolo }}</h3>
        <p>{{ corso.argomenti }}</p>
        <p class="tassello-dato"><b>{{ corso.note }} note</b><span>{{ corso.professore }}</span></p>
      </div>
      <div class="tassello-visual">
        {%- case corso.sigla %}
        {%- when "NetSec" %}{% include visual/rete.html %}
        {%- when "Crypto" %}{% include visual/cifrario.html %}
        {%- when "EHL" %}{% include visual/terminale.html %}
        {%- when "SPL" %}{% include visual/codice.html %}
        {%- when "CNS" %}{% include visual/curva.html %}
        {%- endcase %}
      </div>
    </a>
    {%- endfor %}
  </div>
  <p class="note">Hai trovato un errore negli appunti? Apri una issue nel repository del corso: ogni segnalazione è benvenuta.</p>
</section>

<div class="coda">
  <section>
    <h2><a href="{{ '/progetti/' | relative_url }}">Progetti</a></h2>
    <ul>
      {%- for p in site.data.progetti limit: 3 %}
      <li><a href="{% if p.link_sito %}{{ p.link_sito }}{% else %}{{ p.link_repo }}{% endif %}">{{ p.titolo }}</a><span>{{ p.descrizione }}</span></li>
      {%- endfor %}
    </ul>
  </section>
  <section>
    <h2><a href="{{ '/chi-sono/' | relative_url }}">Chi sono</a></h2>
    <p>Credo che l'Open Source sia il motore dell'innovazione: trasformare buone idee in prodotti sicuri grazie al contributo di tutti.</p>
  </section>
</div>
<script src="{{ '/assets/js/appunti.js' | relative_url }}" defer></script>
