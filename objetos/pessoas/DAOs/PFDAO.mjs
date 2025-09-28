// 01 // localStorage Simulado. localStorage e sessionStorage não funcionam no Node.js puro, somente através do Browser
// 02 // classe construída dentro da pasta "/pessoas/DAOs/PFDAO.mjs"

import { localStorage } from './localStorage.mjs'; // 03 // Importa a simulação de localStorage
import PF from '../PF.js';                          // 04 // Importa a classe PF (Pessoa Física)

export default class PFDAO {                        // 05 // Declara classe PFDAO que será exportada como default

  #pf;                                              // 06 // Atributo privado que armazena a instância de PF

  constructor(pf) {                                 // 07 // Construtor da classe PFDAO
    if (pf instanceof PF) {                         // 08 // Verifica se o objeto passado é uma instância de PF
      this.#pf = pf;                                // 09 // Atribui ao atributo privado
    }
  }

  toJSON() {                                        // 10 // Constrói uma representação em JSON da instância de PF
    let fones = [];                                 // 11 // Cria array para armazenar os telefones

    for (let fone of this.#pf.getTelefones()) {     // 12 // Itera sobre os telefones associados à PF
      fones.push({                                  // 13 // Adiciona ao array um objeto com DDD e número
        ddd: fone.getDdd(),
        numero: fone.getNumero(),
      });
    }

    return {                                        // 17 // Retorna objeto literal que representa todos os dados relevantes da PF
      nome: this.#pf.getNome(),
      email: this.#pf.getEmail(),
      cpf: this.#pf.getCPF(),
      endereco: {
        logradouro: this.#pf.getEndereco().getLogradouro(),
        cep: this.#pf.getEndereco().getCep(),
      },
      telefone: fones,
    };
  }

  saveJSON() {                                      // 30 // Método para salvar o objeto PF em formato JSON no localStorage
    // transforma em string JSON usando stringify() e armazena
    localStorage.setItem("pf", JSON.stringify(this.toJSON())); // 32
  }

  recoveryJSON() {                                  // 34 // Método para recuperar os dados de PF armazenados
    // recupera a string armazenada e transforma em JSON usando parse()
    return JSON.parse(localStorage.getItem("pf"));  // 36
  }

}                                                   // 38 // Fim da classe
