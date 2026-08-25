'use strict';
document.body.classList.add('js-course');
const tasks={
'Atividade — lista de compras':['Crie um array com três produtos, adicione um ao final, remova o primeiro e percorra o resultado com for.','Entregue o JavaScript e a sequência final mostrada no Console.'],
'Atividade — calcular média':['Crie uma função que receba três notas e retorne a média.','Entregue a função, uma chamada de teste e o valor retornado.'],
'Questões — três estruturas':['Responda às quatro perguntas comparando arrays, funções e objetos.','Entregue respostas curtas e a expressão usada para acessar o primeiro nome.'],
'Atividade — catálogo de produtos':['Crie um array de objetos com nome, preço e disponibilidade e uma função que mostre o catálogo.','Entregue o código completo e um exemplo da saída gerada.'],
'Desafio — alunos aprovados':['Crie um array de alunos com nome e nota e uma função que mostre somente quem tem nota maior ou igual a 7.','Entregue o código, os dados de teste e a lista final de aprovados.']};
slides.forEach(s=>{if(tasks[s.title])[s.task,s.deliverable]=tasks[s.title]});
