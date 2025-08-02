const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Banco de dados simples em memória
let tarefas = [];
let id = 1;

// Listar todas as tarefas
app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

// Adicionar nova tarefa
app.post('/tarefas', (req, res) => {
  const { titulo, descricao, prioridade, prazo, media } = req.body;
  const nova = {
    id: id++,
    titulo,
    descricao,
    prioridade,
    prazo,
    media,
    concluida: false
  };
  tarefas.push(nova);
  res.status(201).json(nova);
});

// Marcar como concluída
app.put('/tarefas/:id/concluir', (req, res) => {
  const tarefa = tarefas.find(t => t.id == req.params.id);
  if (tarefa) {
    tarefa.concluida = true;
    res.json(tarefa);
  } else {
    res.status(404).send('Tarefa não encontrada');
  }
});

// Excluir tarefa
app.delete('/tarefas/:id', (req, res) => {
  tarefas = tarefas.filter(t => t.id != req.params.id);
  res.status(204).send();
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`🔥 Servidor rodando em http://localhost:${port}`);
});
