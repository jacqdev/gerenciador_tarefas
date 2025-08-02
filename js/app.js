let tarefas = [];

function salvarTarefas() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function carregarTarefas() {
  const tarefasSalvas = localStorage.getItem('tarefas');
  if (tarefasSalvas) {
    tarefas = JSON.parse(tarefasSalvas);
  }
}

function adicionarTarefa() {
  const titulo = document.getElementById('titulo').value;
  const descricao = document.getElementById('descricao').value;
  const data = document.getElementById('data').value;
  const prioridade = document.getElementById('prioridade').value;

  if (!titulo.trim() || !data || !prioridade) return;

  const novaTarefa = {
    id: Date.now(),
    titulo,
    descricao,
    data,
    prioridade,
    feita: false
  };

  tarefas.push(novaTarefa);
  atualizarQuadro();
  document.getElementById('formTarefa').reset();
}

function concluirTarefa(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (tarefa) {
    tarefa.feita = true;
    atualizarQuadro();
  }
}

function excluirTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  atualizarQuadro();
}

function atualizarQuadro() {
  const pendentesEl = document.getElementById('pendentes');
  const concluidasEl = document.getElementById('concluidas');
  pendentesEl.innerHTML = '';
  concluidasEl.innerHTML = '';

  tarefas.forEach(tarefa => {
    const li = document.createElement('li');
    li.className = 'tarefa';
    li.innerHTML = `
      <strong>${tarefa.titulo}</strong><br>
      ${tarefa.descricao}<br>
      ${tarefa.data} [${tarefa.prioridade}]<br>
      <button onclick="concluirTarefa(${tarefa.id})">✅ Concluir</button>
      <button onclick="excluirTarefa(${tarefa.id})">❌ Excluir</button>
    `;

    if (tarefa.feita) {
      concluidasEl.appendChild(li);
    } else {
      pendentesEl.appendChild(li);
    }
  });

  document.getElementById('contPendentes').textContent = tarefas.filter(t => !t.feita).length;
  document.getElementById('contConcluidas').textContent = tarefas.filter(t => t.feita).length;

  salvarTarefas();
}

// Ligar evento ao enviar o formulário
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('formTarefa').addEventListener('submit', function (event) {
    event.preventDefault();
    adicionarTarefa();
  });

  carregarTarefas();
  atualizarQuadro();
});

