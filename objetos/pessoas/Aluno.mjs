export class Aluno {
  constructor(nome, matricula, curso) {
    this.nome = nome;
    this.matricula = matricula;
    this.curso = curso;
  }

  exibir() {
    return `Nome: ${this.nome}, Matrícula: ${this.matricula}, Curso: ${this.curso}`;
  }

  toJSON() {
    return {
      nome: this.nome,
      matricula: this.matricula,
      curso: this.curso
    };
  }

  static recoveryJSON(json) {
    return new Aluno(json.nome, json.matricula, json.curso);
  }
}