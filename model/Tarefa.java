package model;

public class Tarefa {
    private String titulo;
    private String descricao;
    private String prioridade;
    private String prazo;
    private boolean concluida;

    public Tarefa(String titulo, String descricao, String prioridade, String prazo) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.prioridade = prioridade;
        this.prazo = prazo;
        this.concluida = false;
    }

    public void marcarComoConcluida() {
        this.concluida = true;
    }

    public boolean isConcluida() {
        return concluida;
    }

    // Getters e Setters
    public String getTitulo() { return titulo; }
    public String getDescricao() { return descricao; }
    public String getPrioridade() { return prioridade; }
    public String getPrazo() { return prazo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
    public void setPrioridade(String prioridade) { this.prioridade = prioridade; }
    public void setPrazo(String prazo) { this.prazo = prazo; }
}
