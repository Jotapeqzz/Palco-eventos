var form = document.getElementById("event-form");
var lista = document.getElementById("events-list");
var campoBusca = document.getElementById("event-search");
var campoFiltro = document.getElementById("event-filter");
var botaoEnviar = form.querySelector("button[type=submit]");
var titulo = form.closest(".painel").querySelector("h2");

var campoNome = document.getElementById("event-name");
var campoLocal = document.getElementById("event-place");
var campoData = document.getElementById("event-date");
var campoHorario = document.getElementById("event-time");
var campoCapacidade = document.getElementById("event-capacity");
var campoDescricao = document.getElementById("event-description");
var todosCampos = [campoNome, campoLocal, campoData, campoHorario, campoCapacidade];

var idEditando = ""; 

function mostrarEventos() {
  var todos = pegarEventos();
  var inscricoes = pegarInscricoes();
  var busca = campoBusca.value.toLowerCase().trim();
  var html = "";
  ordenarPorData(todos);

  for (var i = 0; i < todos.length; i++) {
    var texto = (todos[i].nome + " " + todos[i].local).toLowerCase();
    var situacao = calcularEvento(todos[i], inscricoes).situacao;
    if (texto.indexOf(busca) != -1 && (campoFiltro.value == "" || campoFiltro.value == situacao)) {
      html += criarCard(todos[i], true);
    }
  }
  if (html == "") {
    html = '<p class="vazio-lista">Nenhum evento encontrado.</p>';
  }
  lista.innerHTML = html;
}

function tirarMarcacoes() {
  for (var i = 0; i < todosCampos.length; i++) todosCampos[i].classList.remove("invalido");
}

function erro(campo, mensagem) {
  campo.classList.add("invalido");
  campo.focus();
  mostrarMensagem(mensagem, "erro");
  return false;
}

function validarEvento(nome, local, data, horario, capacidade) {
  if (nome.length < 3) return erro(campoNome, "Informe o nome do evento (mínimo de 3 caracteres).");
  if (local.length < 2) return erro(campoLocal, "Informe o local do evento.");
  if (data == "") return erro(campoData, "Informe uma data válida.");
  if (horario == "") return erro(campoHorario, "Informe o horário do evento.");
  if (isNaN(capacidade) || capacidade < 1 || capacidade % 1 != 0) {
    return erro(campoCapacidade, "A capacidade deve ser um número inteiro de 1 em diante.");
  }
  var inscritos = contarInscritos(idEditando, pegarInscricoes());
  if (idEditando != "" && capacidade < inscritos) {
    return erro(campoCapacidade, "Este evento já tem " + inscritos + " inscritos. A capacidade não pode ser menor.");
  }

  var eventos = pegarEventos();
  for (var i = 0; i < eventos.length; i++) {
    var e = eventos[i];
    if (e.id != idEditando && e.nome.toLowerCase() == nome.toLowerCase() && e.data == data && e.local.toLowerCase() == local.toLowerCase()) {
      return erro(campoNome, "Já existe um evento com esse nome, data e local.");
    }
  }
  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  tirarMarcacoes();

  var dados = {
    nome: campoNome.value.trim(),
    local: campoLocal.value.trim(),
    data: campoData.value,
    horario: campoHorario.value,
    capacidade: Number(campoCapacidade.value),
    descricao: campoDescricao.value.trim()
  };
  if (!validarEvento(dados.nome, dados.local, dados.data, dados.horario, dados.capacidade)) return;

  var eventos = pegarEventos();
  if (idEditando != "") {
    for (var i = 0; i < eventos.length; i++) {
      if (eventos[i].id == idEditando) {
        dados.id = idEditando;
        eventos[i] = dados;
      }
    }
    mostrarMensagem("Evento atualizado com sucesso!", "sucesso");
  } else {
    dados.id = gerarId();
    eventos.push(dados);
    mostrarMensagem("Evento cadastrado com sucesso!", "sucesso");
  }
  salvarEventos(eventos);
  form.reset();
  mostrarEventos();
});

function sairDaEdicao() {
  idEditando = "";
  botaoEnviar.textContent = "Enviar evento";
  titulo.textContent = "NOVO EVENTO";
  tirarMarcacoes();
}
form.addEventListener("reset", sairDaEdicao);

function editarEvento(id) {
  var eventos = pegarEventos();
  for (var i = 0; i < eventos.length; i++) {
    if (eventos[i].id == id) {
      idEditando = id;
      campoNome.value = eventos[i].nome;
      campoLocal.value = eventos[i].local;
      campoData.value = eventos[i].data;
      campoHorario.value = eventos[i].horario;
      campoCapacidade.value = eventos[i].capacidade;
      campoDescricao.value = eventos[i].descricao;
      botaoEnviar.textContent = "Salvar alterações";
      titulo.textContent = "EDITAR EVENTO";
      tirarMarcacoes();
      form.scrollIntoView();
      mostrarMensagem("Editando evento. Altere os dados e salve.", "info");
    }
  }
}

function excluirEvento(id) {
  if (!confirm("Deseja excluir este evento? As inscrições dele também serão removidas.")) return;
  salvarEventos(removerItens(pegarEventos(), "id", id));
  salvarInscricoes(removerItens(pegarInscricoes(), "eventoId", id));
  if (idEditando == id) form.reset();
  mostrarMensagem("Evento excluído.", "sucesso");
  mostrarEventos();
}

campoBusca.addEventListener("input", mostrarEventos);
campoFiltro.addEventListener("change", mostrarEventos);
mostrarEventos();