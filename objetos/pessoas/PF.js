// 01 // Arquivo criado para exemplo de Pessoa Física (PF) no projeto

const Pessoa = require('./Pessoa');  // Importa a classe base Pessoa (superclasse)

// 02
class PF extends Pessoa {  // Declaração da classe PF herdando de Pessoa
  #cpf;  // Atributo privado para armazenar CPF
  #nome; // Atributo privado para armazenar o nome completo

  // 03 // Método para definir o CPF
  setCPF(cpf) {
    /*
    // 04 Comentários explicando operadores de comparação
    <  : menor que
    >  : maior que
    <= : menor ou igual que
    >= : maior ou igual que
    */
    if (cpf) {
      if (cpf.length === 11) {  // Verifica se o CPF tem 11 caracteres
        this.#cpf = cpf;       // Atribui o CPF ao atributo privado
        return true;
      }
      return false;            // Retorna false caso o CPF não tenha 11 caracteres
    }
    return false;              // Retorna false se o CPF não for informado
  }

  // 05 // Método para obter o CPF
  getCPF() {
    return this.#cpf;          // Retorna o CPF
  }

  // 06 // Método para definir o nome completo
  setNome(nome) {
    if (nome && nome !== '') { // Verifica se o nome não é vazio
      this.#nome = nome;       // Atribui o nome ao atributo privado
      return true;
    }
    return false;              // Retorna false se o nome não for informado
  }

  // 07 // Método para obter o nome completo
  getNome() {
    return this.#nome;         // Retorna o nome completo
  }

  // 08 // Sobrescrita do método setEmail herdado da classe Pessoa
  setEmail(email) {
    if (email !== '') {
      if (email.includes('@')) {  // Verifica se o email contém "@" para validar
        super.setEmail(email);    // Chama o método da superclasse (Pessoa)
        return true;
      }
    }
    return false;               // Retorna false se o email for vazio ou inválido
  }

} // fim da classe PF

// 09 // Exporta a classe PF para uso externo
module.exports = PF;
