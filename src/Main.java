package view;

import controller.TarefaController;
import model.Tarefa;

public class Main {
    public static void main(String[] args) {
        TarefaController controller = new TarefaController();

        Tarefa tarefa1 = new Tarefa("Estudar Java", "Revisar conceitos de OOP", "Alta", "2025-07-30");
        controller.adicionarTarefa(tarefa1);

        for (Tarefa t : controller.getTarefas()) {
            System.out.println("Tarefa: " + t.getTitulo());
            System.out.println("Descrição: " + t.getDescricao());
            System.out.println("Prioridade: " + t.getPrioridade());
            System.out.println("Prazo: " + t.getPrazo());
            System.out.println("Concluída: " + t.isConcluida());
            System.out.println("-------------");
        }
    }
}
