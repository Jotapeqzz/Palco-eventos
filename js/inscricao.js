var form = document.getElementById("registration-form");
var campoNome = document.getElementById("reg-name");
var campoEmail = document.getElementById("reg-email");
var campoEvento = document.getElementById("reg-event");
var info = document.getElementById("reg-info");

function preencherSelect(idSelecionado) {
  var eventos = pegarEventos();
  var inscricoes = pegarInscricoes();
  var html = '<option value="">Selecione um evento</option>';
  ordenarPorData(eventos);

  for (var i = 0; i < eventos.length; i++) {
    var situacao = calcularEvento(eventos[i], inscricoes).situacao;
    var extra = "", desativado = "";
    if (situacao != "disponivel") {
      extra = " (" + situacao + ")";
      desativado = "disabled";
    }
    html += '<option value="' + eventos[i].id + '" ' + desativado + '>' + escapar(eventos[i].nome) + " — " + formatarData(eventos[i].data) + extra + '</option>';
  }
  campoEvento.innerHTML = html;

  for (var j = 0; j < eventos.length; j++) {
    if (eventos[j].id == idSelecionado && calcularEvento(eventos[j], inscricoes).situacao == "disponivel") {
      campoEvento.value = idSelecionado;
    }
  }
  mostrarInfoVagas();
}

function mostrarInfoVagas() {
  var eventos = pegarEventos();
  info.textContent = "";
  if (eventos.length == 0) info.textContent = "Nenhum evento cadastrado. Cadastre um evento primeiro na página Eventos.";
  for (var i = 0; i < eventos.length; i++) {
    if (eventos[i].id == campoEvento.value) {
      var r = calcularEvento(eventos[i], pegarInscricoes());
      info.textContent = r.vagas + " vagas restantes de " + r.capacidade + " (" + r.ocupacao + "% de ocupação).";
    }
  }
}
campoEvento.addEventListener("change", mostrarInfoVagas);

function erro(campo, mensagem) {
  campo.classList.add("invalido");
  campo.focus();
  mostrarMensagem(mensagem, "erro");
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var nome = campoNome.value.trim();
  var email = campoEmail.value.trim().toLowerCase();
  var eventoId = campoEvento.value;
  campoNome.classList.remove("invalido");
  campoEmail.classList.remove("invalido");
  campoEvento.classList.remove("invalido");

  if (nome.length < 3) return erro(campoNome, "Informe seu nome completo (mínimo de 3 caracteres).");
  var arroba = email.indexOf("@");
  var ponto = email.lastIndexOf(".");
  if (arroba < 1 || ponto < arroba + 2 || ponto >= email.length - 1 || email.indexOf(" ") != -1) {
    return erro(campoEmail, "Informe um e-mail válido, como nome@email.com.");
  }
  if (eventoId == "") return erro(campoEvento, "Selecione um evento.");

  var eventos = pegarEventos();
  var evento = null;
  for (var i = 0; i < eventos.length; i++) {
    if (eventos[i].id == eventoId) evento = eventos[i];
  }
  if (evento == null) return erro(campoEvento, "Esse evento não existe mais.");

  var inscricoes = pegarInscricoes();
  var situacao = calcularEvento(evento, inscricoes).situacao;
  if (situacao == "encerrado") return erro(campoEvento, "Esse evento já foi encerrado.");
  if (situacao == "lotado") return erro(campoEvento, "Não há mais vagas para esse evento.");

  for (var j = 0; j < inscricoes.length; j++) {
    if (inscricoes[j].eventoId == eventoId && inscricoes[j].email == email) {
      return erro(campoEmail, "Esse e-mail já está inscrito neste evento.");
    }
  }

  inscricoes.push({ id: gerarId(), eventoId: eventoId, nome: nome, email: email, criadoEm: new Date().toISOString() });
  salvarInscricoes(inscricoes);
  mostrarMensagem('Inscrição confirmada em "' + evento.nome + '"!', "sucesso");
  form.reset();
  preencherSelect("");
});

preencherSelect(pegarParametro("evento"));