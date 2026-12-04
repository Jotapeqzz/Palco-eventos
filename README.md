# Palco — Gestão de Eventos

**Disciplina:** Desenvolvimento Front-End (2AV)

## Integrantes
- Marcos Gabriel Rocha Galvão
- Iago Vinicius Bandeira dos Santos
- João Pedro Gonçalves De Lima
- Iasmim Sales Rodrigues
- Miguel Victor Victor de Oliveira Santos

## Descrição da solução
O **Palco** é uma aplicação web desenvolvida com HTML, CSS e JavaScript puros, sem frameworks e sem back-end, para ajudar uma empresa a organizar seus eventos. O organizador pode cadastrar eventos, acompanhar vagas disponíveis e consultar participantes inscritos. Os participantes podem escolher um evento e realizar sua inscrição. Os dados ficam armazenados no navegador utilizando `localStorage`.

## Páginas da aplicação

| Página | Arquivo | Descrição |
|---|---|---|
| Início | `index.html` | Apresentação do Palco e indicadores gerais |
| Eventos | `eventos.html` | Cadastro, edição, exclusão, busca e filtros de eventos |
| Inscrição | `inscricao.html` | Formulário para inscrição de participantes |
| Participantes | `participantes.html` | Lista de inscritos, filtros e cancelamento de inscrições |

## Principais funcionalidades
- Cadastro, edição e exclusão de eventos, com validação
- Busca por nome ou local e filtro por situação (disponível, lotado ou encerrado)
- Cálculo automático de inscritos, vagas restantes e percentual de ocupação
- Indicadores na página inicial: eventos cadastrados, participantes inscritos e vagas disponíveis
- Inscrição de participantes, bloqueando eventos lotados, encerrados e e-mails repetidos no mesmo evento
- Lista de participantes com busca por nome ou e-mail e filtro por evento
- Cancelamento de inscrições
- Mensagens de sucesso, erro e confirmação
- Persistência dos dados utilizando `localStorage`
- Layout responsivo para computadores e celulares

## Identidade visual
- **Cores:** roxo `#6a4fd8`, lilás `#ebe7fb`, preto `#0b0b0b`, fundo cinza-claro `#f7f7f7` e cinza para textos de apoio
- **Fontes:** Archivo Narrow nos títulos e Source Serif 4 nos textos
- **Logo:** quadrado roxo com a letra "P", acompanhado de "palco." e "GESTÃO DE EVENTOS"

## Estrutura de arquivos

```text
palco-paginas/
├── index.html
├── eventos.html
├── inscricao.html
├── participantes.html
├── css/
├── js/
├── assets/
│   └── imagens/
├── README.md
└── PLANEJAMENTO.md
```

## Como executar
1. Baixe e extraia a pasta do projeto.
2. Abra o arquivo `index.html` em um navegador moderno (Chrome, Edge ou Firefox).
3. Não é necessário instalar nada nem utilizar servidor.

## Divisão das responsabilidades
- **Marcos Gabriel e Miguel Victor:** HTML, CSS e responsividade e Eventos.js
- **João Pedro:** JavaScript de participantes e página inicial, além da documentação e Índex.js
- **Iago Vinicius:** JavaScript de inscrições e telas
- **Iasmim Sales Rodrigues:** documentação, telas e `script.js` 
