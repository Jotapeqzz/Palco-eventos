var selectEvento = document.getElementById("participant-event");
var campoBusca = document.getElementById("participant-search");
var corpo = document.getElementById("participants-body");
var vazio = document.getElementById("empty-participants");
var resumo = document.getElementById("participants-summary");

function preencherSelect(idSelecionado) {
  var eventos = pegarEventos();
  var html = '<option value="">Todos eventos</option>';
  for (var i = 0; i < eventos.length; i++) {
    html += '<option value="' + eventos[i].id + '">' + escapar(eventos[i].nome) + '</option>';
  }
  selectEvento.innerHTML = html;
  if (idSelecionado != "") selectEvento.value = idSelecionado;
}

function mostrarParticipantes() {
  var eventos = pegarEventos();
  var todas = pegarInscricoes();
  var busca = campoBusca.value.toLowerCase().trim();
  var html = "";
  var quantidade = 0;

  todas.sort(function (a, b) { return b.criadoEm.localeCompare(a.criadoEm); });

  for (var i = 0; i < todas.length; i++) {
    var insc = todas[i];
    var texto = (insc.nome + " " + insc.email).toLowerCase();
    if ((selectEvento.value == "" || insc.eventoId == selectEvento.value) && texto.indexOf(busca) != -1) {
      var nomeEvento = "Evento removido";
      for (var j = 0; j < eventos.length; j++) {
        if (eventos[j].id == insc.eventoId) nomeEvento = eventos[j].nome;
      }
      html += "<tr><td>" + escapar(insc.nome) + "</td><td>" + escapar(insc.email) + "</td><td>" + escapar(nomeEvento) + "</td>";
      html += "<td>" + formatarDataHora(insc.criadoEm) + "</td>";
      html += '<td><button type="button" class="btn perigo pequeno" onclick="cancelarInscricao(\'' + insc.id + '\')">Cancelar inscrição</button></td></tr>';
      quantidade++;
    }
  }
  corpo.innerHTML = html;
  vazio.hidden = quantidade > 0;

  resumo.textContent = todas.length + " inscrições em " + eventos.length + " eventos";
  for (var k = 0; k < eventos.length; k++) {
    if (eventos[k].id == selectEvento.value) {
      var r = calcularEvento(eventos[k], todas);
      resumo.textContent = eventos[k].nome + ": " + r.inscritos + " inscritos · " + r.vagas + " vagas disponíveis · " + r.ocupacao + "% de ocupação";
    }
  }
}

function cancelarInscricao(id) {
  if (!confirm("Deseja cancelar esta inscrição?")) return;
  salvarInscricoes(removerItens(pegarInscricoes(), "id", id));
  mostrarMensagem("Inscrição cancelada.", "sucesso");
  mostrarParticipantes();
}

selectEvento.addEventListener("change", mostrarParticipantes);
campoBusca.addEventListener("input", mostrarParticipantes);
preencherSelect(pegarParametro("evento"));
mostrarParticipantes();