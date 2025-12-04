// Exercícios

// Crie um pequeno sistema para gerenciar tarefas utilizando função construtora. Cada tarefa
// deve ter:

// título

// descrição

// status (inicialmente "pendente")


// Parte 1 – Criar a Função Construtora

// Desenvolva uma função construtora chamada Tarefa que receba titulo e descricao como
// parâmetros.

// Dentro da função, defina o atributo status com valor padrão "pendente".

// Exemplo de uso esperado:


// const t1 = new Tarefa("Ler artigo", "Ler o artigo sobre otimização em IA");

// console.log(t1.status); // "pendente"

// Parte 2 – Adicionar Métodos ao Prototype


// Implemente três métodos no Tarefa.prototype:

// 1) concluir()

// Altera o status para "concluída".

// 2)resumir()

// Retorna uma string no formato:

// "Título: <titulo> | Status: <status>"

// 3)alterarDescricao(novaDescricao)

// Atualiza o campo descricao.

// Parte 3 – Testar o Sistema


// Crie três instâncias de Tarefa e:

// 1)Altere a descrição de uma delas.

// 2)Conclua outra.

// 3)Exiba o resumo de todas as tarefas utilizando o método resumir().


function Tarefa (titulo, descricao){
    let status = "pendente";

}

const t1 = new Tarefa("Ler artigo", "Ler o artigo sobre otimização em IA");

console.log(t1.status); // "pendente"