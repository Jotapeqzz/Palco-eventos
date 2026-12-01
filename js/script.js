function pegarEventos() { return JSON.parse(localStorage.getItem("palco.eventos")) || []; }
function pegarInscricoes() { return JSON.parse(localStorage.getItem("palco.inscricoes")) || []; }
function salvarEventos(lista) { localStorage.setItem("palco.eventos", JSON.stringify(lista)); }
function salvarInscricoes(lista) { localStorage.setItem("palco.inscricoes", JSON.stringify(lista)); }

if (localStorage.getItem("palco.eventos") == null) {
  salvarEventos([{ id: "evt-exemplo", nome: "Equipe Tech", local: "Centro de Convenções", data: "2026-12-05",
    horario: "19:00", capacidade: 12, descricao: "Um encontro para compartilhar ideias, criatividade e novas oportunidades." }]);
}

function gerarId() { return Date.now() + "" + Math.floor(Math.random() * 10000); }

function escapar(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function formatarData(d) { var p = d.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
function dois(n) { return n < 10 ? "0" + n : "" + n; }
function formatarDataHora(t) {
  var d = new Date(t);
  return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear() + " " + dois(d.getHours()) + ":" + dois(d.getMinutes());
}

function pegarParametro(nome) { return new URLSearchParams(window.location.search).get(nome) || ""; }

function ordenarPorData(lista) {
  lista.sort(function (a, b) { return (a.data + a.horario).localeCompare(b.data + b.horario); });
}

function removerItens(lista, campo, valor) {
  var nova = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i][campo] != valor) nova.push(lista[i]);
  }
  return nova;
}

function contarInscritos(eventoId, inscricoes) {
  var total = 0;
  for (var i = 0; i < inscricoes.length; i++) {
    if (inscricoes[i].eventoId == eventoId) total++;
  }
  return total;
}

function calcularEvento(ev, inscricoes) {
  var inscritos = contarInscritos(ev.id, inscricoes);
  var capacidade = Number(ev.capacidade);
  var vagas = Math.max(0, capacidade - inscritos);
  var ocupacao = Math.min(100, Math.round(inscritos / capacidade * 100));
  var situacao = "disponivel";
  if (new Date(ev.data + "T" + ev.horario) < new Date()) situacao = "encerrado";
  else if (inscritos >= capacidade) situacao = "lotado";
  return { inscritos: inscritos, capacidade: capacidade, vagas: vagas, ocupacao: ocupacao, situacao: situacao };
}

function mostrarMensagem(texto, tipo) {
  var area = document.getElementById("toasts");
  if (area == null) {
    area = document.createElement("div");
    area.id = "toasts";
    area.className = "toasts";
    document.body.appendChild(area);
  }
  var msg = document.createElement("div");
  msg.className = "toast " + tipo;
  msg.textContent = texto;
  area.appendChild(msg);
  setTimeout(function () { msg.remove(); }, 4000);
}

function criarCard(ev, comAcoes) {
  var r = calcularEvento(ev, pegarInscricoes());
  var selo = { disponivel: "Inscrições abertas", lotado: "Lotado", encerrado: "Encerrado" };
  var botao = '<a class="btn secundario cheio" href="inscricao.html?evento=' + ev.id + '">Quero participar</a>';
  if (r.situacao == "lotado") botao = '<span class="btn secundario cheio desativado">Vagas esgotadas</span>';
  if (r.situacao == "encerrado") botao = '<span class="btn secundario cheio desativado">Evento encerrado</span>';

  var html = '<article class="card-evento">';
  html += '<span class="selo ' + (r.situacao == "disponivel" ? "" : r.situacao) + '">' + selo[r.situacao] + '</span>';
  html += '<h3>' + escapar(ev.nome) + '</h3>';
  html += '<p class="desc">' + escapar(ev.descricao || "Sem descrição.") + '</p>';
  html += '<p class="meta"><span>📅 ' + formatarData(ev.data) + ' · ' + ev.horario + '</span><span>📍 ' + escapar(ev.local) + '</span></p>';
  html += '<p class="meta"><span>' + r.inscritos + ' inscritos</span><span>' + r.vagas + ' vagas restantes</span></p>';
  html += '<div class="barra"><i class="' + (r.ocupacao >= 100 ? "cheia" : "") + '" style="width:' + r.ocupacao + '%"></i></div>';
  html += '<p class="meta"><span>' + r.ocupacao + '% de ocupação</span></p>' + botao;
  if (comAcoes) {
    html += '<div class="acoes-card">';
    html += '<button type="button" class="btn secundario pequeno" onclick="editarEvento(\'' + ev.id + '\')">Editar</button>';
    html += '<button type="button" class="btn perigo pequeno" onclick="excluirEvento(\'' + ev.id + '\')">Excluir</button>';
    html += '<a class="btn secundario pequeno" href="participantes.html?evento=' + ev.id + '">Inscritos</a></div>';
  }
  return html + '</article>';
}