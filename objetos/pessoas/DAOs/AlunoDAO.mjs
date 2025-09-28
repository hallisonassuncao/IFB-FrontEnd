import { Aluno } from '../Aluno.mjs';
import { salvarAluno, listarAlunos } from './localStorage.mjs';

export class AlunoDAO {
  static salvar(aluno) {
    salvarAluno(aluno);
  }

  static listar() {
    return listarAlunos().map(
      (dados) => new Aluno(dados.nome, dados.matricula, dados.curso)
    );
  }
}
