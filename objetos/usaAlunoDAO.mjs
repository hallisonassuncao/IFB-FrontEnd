import { Aluno } from './pessoas/Aluno.mjs';
import { AlunoDAO } from './pessoas/DAOs/AlunoDAO.mjs';

const aluno1 = new Aluno('Ana Luiza Oliveira', '20250601', 'Redes De Computadores (IESB)');
const aluno2 = new Aluno('Milton Assuncao', '202500502', 'Front-End (IFB)');
const aluno3 = new Aluno('Bruna Costa Silva', '202501203', 'Engenharia de Software (UnB)');
const aluno4 = new Aluno('Carlos Eduardo Mendes', '202503404', 'Análise e Desenvolvimento de Sistemas');
const aluno5 = new Aluno('Daniela Rocha Lima', '202504505', 'Ciência da Computação (UCB)');
const aluno6 = new Aluno('Felipe Martins Souza', '202502606', 'Segurança da Informação (UniCEUB)');
const aluno7 = new Aluno('Gabriela Torres Almeida', '202505707', 'Banco de Dados (Senac)');
const aluno8 = new Aluno('Henrique Vasconcelos', '202506808', 'Desenvolvimento Mobile (IFB)');
const aluno9 = new Aluno('Isabela Ferreira Pinto', '202507909', 'Inteligência Artificial (UnB)');
const aluno10 = new Aluno('João Pedro Carvalho', '202508010', 'Programação Web (IESB)');

AlunoDAO.salvar(aluno1);
AlunoDAO.salvar(aluno2);
AlunoDAO.salvar(aluno3);
AlunoDAO.salvar(aluno4);
AlunoDAO.salvar(aluno5);
AlunoDAO.salvar(aluno6);
AlunoDAO.salvar(aluno7);
AlunoDAO.salvar(aluno8);
AlunoDAO.salvar(aluno9);
AlunoDAO.salvar(aluno10);

const alunos = AlunoDAO.listar();

alunos.forEach((aluno) => {
  console.log(aluno.exibir());
});
