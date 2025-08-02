const baseURL = 'http://localhost:3000/tarefas';

const tarefaForm = document.querySelector('form');
const listaPendentes = document.querySelector('.pendentes');
const listaConcluidas = document.querySelector('.concluidas');
const contadorPendentes = document.querySelector('.contador-pendentes');
const contadorConcluidas = document.querySelector('.contador-concluidas');
let todasTarefas = []; // cache para ordenação

// Carrega e exibe tarefas
async function carregarTarefas() {
  const res = await fetch(baseURL);
  todasTarefas = await res.json();
  renderizarTarefas();
}

// Renderiza tarefas com base no array atual
function renderizarTarefas() {
  listaPendentes.innerHTML = '';
  listaConcluidas.innerHTML = '';

  let pendentes = 0;
  let concluidas = 0;

  todasTarefas.forEach(tarefa => {
    const elemento = document.createElement('div');
    elemento.className = 'tarefa';
    if (tarefa.concluida) {
      elemento.classList.add('concluida');
    }

    elemento.innerHTML = `
      <strong>${tarefa.titulo}</strong> (${tarefa.prazo}) - ${tarefa.descricao}
      <button onclick="concluir(${tarefa.id})" ${tarefa.concluida ? 'disabled' : ''}>✅ Concluir</button>
      <button onclick="excluir(${tarefa.id})">❌ Excluir</button>
    `;

    if (tarefa.concluida) {
      listaConcluidas.appendChild(elemento);
      concluidas++;
    } else {
      listaPendentes.appendChild(elemento);
      pendentes++;
    }
  });

  contadorPendentes.textContent = `Pendentes: ${pendentes}`;
  contadorConcluidas.textContent = `Concluídas: ${concluidas}`;
}

// Adiciona nova tarefa
tarefaForm.onsubmit = async e => {
  e.preventDefault();

  const dados = {
    titulo: tarefaForm.titulo.value,
    descricao: tarefaForm.descricao.value,
    prioridade: tarefaForm.prioridade.value,
    prazo: tarefaForm.prazo.value,
    media: tarefaForm.media.value,
    concluida: false
  };

  if (!dados.titulo || !dados.prazo || !dados.media) {
    alert('Preencha os campos obrigatórios.');
    return;
  }

  await fetch(baseURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  });

  tarefaForm.reset();
  carregarTarefas();
};

// Conclui tarefa
async function concluir(id) {
  await fetch(`${baseURL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ concluida: true })
  });
  carregarTarefas();
}

// Exclui tarefa
async function excluir(id) {
  await fetch(`${baseURL}/${id}`, { method: 'DELETE' });
  carregarTarefas();
}

// Ordena por prioridade
function ordenarPorPrioridade() {
  todasTarefas.sort((a, b) => a.prioridade.localeCompare(b.prioridade));
  renderizarTarefas();
}

// Ordena por prazo
function ordenarPorPrazo() {
  todasTarefas.sort((a, b) => new Date(a.prazo) - new Date(b.prazo));
  renderizarTarefas();
}

// Exporta funções para os botões
window.ordenarPorPrioridade = ordenarPorPrioridade;
window.ordenarPorPrazo = ordenarPorPrazo;

// Inicializa app
carregarTarefas();
