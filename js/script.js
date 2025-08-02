const tituloEl = document.querySelector("#titulo");
const descricaoEl = document.querySelector("#descricao");
const prazoEl = document.querySelector("#prazo");
const prioridadeEl = document.querySelector("#prioridade");
const formEl = document.querySelector("#tarefa-form");

function editarTarefa(id) {
  const tarefa = document.querySelector(`[onclick="editarTarefa(${id})"]`).closest("li");

  // Aqui você pode mostrar um modal ou pré-preencher o formulário
  tituloEl.value = tarefa.querySelector("strong").textContent;
  descricaoEl.value = tarefa.querySelector("br + br").previousSibling.textContent;
  // E assim por diante...

  // Altera o comportamento do submit temporariamente:
  formEl.onsubmit = function (e) {
    e.preventDefault();

    const atualizada = {
      titulo: tituloEl.value,
      descricao: descricaoEl.value,
      prazo: prazoEl.value,
      prioridade: prioridadeEl.value
    };

    fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(atualizada)
    })
      .then(res => res.json())
      .then(() => {
        formEl.reset();
        formEl.onsubmit = null; // volta ao comportamento original
        carregarTarefas();
      })
      .catch(err => console.error("Erro ao editar tarefa:", err));
  };
}