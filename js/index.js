var eventos = pegarEventos();
var inscricoes = pegarInscricoes();
var vagasAbertas = 0;
var proximos = [];

for (var i = 0; i < eventos.length; i++) {
  var r = calcularEvento(eventos[i], inscricoes);
  if (r.situacao != "encerrado") {
    vagasAbertas += r.vagas;
    proximos.push(eventos[i]);
  }
}

document.getElementById("stat-eventos").textContent = eventos.length;
document.getElementById("stat-inscritos").textContent = inscricoes.length;
document.getElementById("stat-vagas").textContent = vagasAbertas;

ordenarPorData(proximos);
var html = "";
for (var j = 0; j < proximos.length && j < 3; j++) { // só os 3 primeiros
  html += criarCard(proximos[j], false);
}
if (html == "") {
  html = '<p class="vazio-lista">Nenhum evento disponível no momento. <a href="eventos.html"><u>Cadastre um evento</u></a>.</p>';
}
document.getElementById("next-events").innerHTML = html;