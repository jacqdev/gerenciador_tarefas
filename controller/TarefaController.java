package controller;

import model.Tarefa;
import java.util.ArrayList;
import java.util.List;

public class TarefaController {
    private final List<Tarefa> lista;

    public TarefaController() {
        lista = new ArrayList<>();
    }

    // Adiciona tarefa à lista
    public void adicionarTarefa(Tarefa tarefa) {
        lista.add(tarefa);
    }

    // Remove tarefa por índice
    public boolean removerTarefa(int index) {
        if (index >= 0 && index < lista.size()) {
            lista.remove(index);
            return true;
        }
        return false;
    }

    // Retorna todas as tarefas
    public List<Tarefa> getTarefas() {
        return lista;
    }

    // Retorna apenas tarefas concluídas
    public List<Tarefa> getConcluidas() {
        List<Tarefa> concluidas = new ArrayList<>();
        for (Tarefa t : lista) {
            if (t.isConcluida()) {
                concluidas.add(t);
            }
        }
        return concluidas;
    }

    // Retorna apenas tarefas pendentes
    public List<Tarefa> getPendentes() {
        List<Tarefa> pendentes = new ArrayList<>();
        for (Tarefa t : lista) {
            if (!t.isConcluida()) {
                pendentes.add(t);
            }
        }
        return pendentes;
    }

    // Marca uma tarefa como concluída
    public boolean concluirTarefa(int index) {
        if (index >= 0 && index < lista.size()) {
            lista.get(index).marcarComoConcluida();
            return true;
        }
        return false;
    }

    // Calcula a média de tarefas (Alta, Moderada, Baixa) com base no total
    public String calcularMediaTarefas() {
        int total = lista.size();
        if (total <= 2) return "Baixa";
        if (total <= 7) return "Moderada";
        return "Alta";
    }
}
