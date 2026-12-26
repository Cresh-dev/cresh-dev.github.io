// Home: ricerca unica su tutti i corsi.
// I corsi si leggono dall'elenco in pagina (generato da _data/corsi.yml);
// il testo delle note arriva dall'indice che ogni sito Quartz pubblica già.
(function () {
  var corsi = Array.prototype.map.call(document.querySelectorAll(".tassello[data-repo]"), function (a) {
    return { sigla: a.dataset.sigla, url: a.getAttribute("href") };
  });
  // --- Ricerca ---
  var modulo = document.getElementById("ricerca");
  if (!modulo || !window.fetch) return;
  modulo.hidden = false;
  var campoQ = document.getElementById("q");
  var stato = document.getElementById("stato");
  var lista = document.getElementById("risultati");
  var spunti = document.getElementById("spunti");
  var note = null, attesa = null;

  function piatto(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function carica() {
    if (attesa) return attesa;
    attesa = Promise.all(corsi.map(function (c) {
      return fetch(new URL(c.url).pathname + "static/contentIndex.json").then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).then(function (indice) {
        return Object.keys(indice).filter(function (k) {
          return !/^tags\/|(^|\/)index$/.test(k) && indice[k].content;
        }).map(function (k) {
          return { corso: c, titolo: indice[k].title, url: c.url + k.split("/").map(encodeURIComponent).join("/"), t: piatto(indice[k].title), testo: piatto(indice[k].content) };
        });
      });
    })).then(function (parti) {
      note = [].concat.apply([], parti);
    });
    attesa.catch(function () { attesa = null; });
    return attesa;
  }

  function mostra() {
    var parole = piatto(campoQ.value).split(/\s+/).filter(Boolean);
    lista.textContent = "";
    spunti.hidden = parole.length > 0;
    if (parole.join("").length < 2) { stato.textContent = ""; return; }
    if (!note) { stato.textContent = "Carico le note…"; return; }
    var trovate = note.map(function (n) {
      var nelTitolo = parole.every(function (p) { return n.t.indexOf(p) >= 0; });
      var ovunque = parole.every(function (p) { return n.t.indexOf(p) >= 0 || n.testo.indexOf(p) >= 0; });
      return { n: n, peso: nelTitolo ? 2 : ovunque ? 1 : 0 };
    }).filter(function (r) { return r.peso; }).sort(function (a, b) { return b.peso - a.peso; });
    stato.textContent = trovate.length ? (trovate.length === 1 ? "1 nota trovata" : trovate.length + " note trovate") + (trovate.length > 5 ? ", ecco le prime 5" : "") : "Nessuna nota trovata. Prova con una parola più breve o in inglese.";
    trovate.slice(0, 5).forEach(function (r) {
      var li = document.createElement("li"), a = document.createElement("a"), s = document.createElement("span");
      a.href = r.n.url;
      a.textContent = r.n.titolo;
      s.textContent = r.n.corso.sigla;
      a.appendChild(s);
      li.appendChild(a);
      lista.appendChild(li);
    });
  }

  campoQ.addEventListener("focus", function () { carica().then(mostra, function () {}); });
  campoQ.addEventListener("input", function () {
    mostra();
    if (!note) carica().then(mostra, function () { stato.textContent = "Non riesco a caricare le note. Controlla la rete e riprova."; });
  });
  spunti.addEventListener("click", function (e) {
    if (e.target.tagName !== "BUTTON") return;
    campoQ.value = e.target.textContent;
    campoQ.focus();
    campoQ.dispatchEvent(new Event("input"));
  });
  modulo.addEventListener("submit", function (e) {
    e.preventDefault();
    var primo = lista.querySelector("a");
    if (primo) location.href = primo.href;
  });
})();
