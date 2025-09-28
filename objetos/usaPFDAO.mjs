// 01 // código construído na pasta "/pessoas/usaPFDAO.mjs"

import PF from './pessoas/PF.js';                      // 02 // Importa a classe Pessoa Física
import PFDAO from './pessoas/DAOs/PFDAO.mjs';          // 03 // Importa a DAO que manipula obje

import Endereco from './pessoas/Endereco.js';          // 04 // Importa a classe Endereco
import Telefone from './pessoas/Telefone.js';          // 05 // Importa a classe Telefone

// * Objeto PF *

const pf = new PF();                                   // 08 // Cria instância de Pessoa Física
pf.setNome("Hallison");                                    // 09 // Define o nome
pf.setEmail("hallison@uol.com.br");                        // 10 // Define o e-mail com validação
pf.setCPF("12345678901");                              // 11 // Define o CPF com validação mínima de tamanho

// * Endereço *

const endPF = new Endereco();                          // 13 // Cria objeto endereço
endPF.setLogradouro("Quadra 1 F, 123");                     // 14 // Define logradouro
endPF.setCep("72245-410");                             // 15 // Define CEP
pf.setEndereco(endPF);                                 // 16 // Associa endereço à pessoa física

// * Telefones *

const fonePF = new Telefone();                         // 18
fonePF.setDdd("61");                                   // 19 // Define DDD
fonePF.setNumero("91231-6000");                        // 20 // Define número
pf.addTelefone(fonePF);                                // 21 // Adiciona telefone ao array da PF

const fonePF2 = new Telefone();                        // 23
fonePF2.setDdd("61");                                  // 24
fonePF2.setNumero("99999-1212");                       // 25
pf.addTelefone(fonePF2);                               // 26

// DAO

const pfdao = new PFDAO(pf);                            // 34 // Cria DAO passando o objeto PF

var y = pfdao.toJSON();                                 // 36 // Gera o JSON do objeto
pfdao.saveJSON();                                       // 37 // Salva no "localStorage" simulado

console.log(y);                                         // 39 // Exibe o objeto JSON diretamente
console.log(JSON.stringify(y));                         // 40 // Exibe o objeto convertido em string JSON
console.log(pfdao.recoveryJSON());                      // 41 // Lê do localStorage e exibe a versão recuperada
