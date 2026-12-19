(function () {
  var input = document.getElementById("search-input");
  var results = document.getElementById("search-results");
  var status = document.getElementById("search-status");
  if (!input || !results) return;
  var index = [];
  function norm(s) {
    return (s || "").toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function render(items, query) {
    results.innerHTML = "";
    if (!query) { status.textContent = index.length + " artigos disponíveis para busca."; return; }
    status.textContent = items.length === 1 ? "1 artigo encontrado." : items.length + " artigos encontrados.";
    items.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "card";
      var tags = (item.tags || []).map(function (t) { return "#" + t; }).join(" ");
      card.innerHTML = '<p class="card-meta"></p><h3><a></a></h3><p class="desc"></p><p class="card-meta tags"></p>';
      card.querySelector(".card-meta").textContent = item.date;
      var link = card.querySelector("h3 a");
      link.href = item.url;
      link.textContent = item.title;
      card.querySelector(".desc").textContent = item.description || "";
      card.querySelector(".tags").textContent = tags;
      results.appendChild(card);
    });
  }
  fetch(window.SHIELDNOTES_INDEX)
    .then(function (r) { return r.json(); })
    .then(function (data) { index = data; render([], ""); })
    .catch(function () { status.textContent = "Não foi possível carregar o índice de busca."; });
  input.addEventListener("input", function () {
    var q = norm(input.value.trim());
    if (!q) { render([], ""); return; }
    var terms = q.split(/\s+/);
    var found = index.filter(function (item) {
      var hay = norm(item.title + " " + item.description + " " + (item.tags || []).join(" ") + " " + (item.categories || []).join(" ") + " " + item.content);
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    render(found, q);
  });
})();
