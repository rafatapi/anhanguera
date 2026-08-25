'use strict';
const tasks={
'Atividade — triplo':['Crie uma função que receba um número e retorne seu triplo.','Entregue a definição da função, uma chamada de teste e o resultado esperado.'],
'Atividade — área do retângulo':['Crie uma função que receba largura e altura e retorne a área.','Entregue o código, uma chamada com valores e o resultado calculado.'],
'Atividade — preço com desconto':['Crie uma função que receba preço e percentual de desconto e retorne o valor final.','Entregue a função, o cálculo realizado e um teste com resultado.'],
'Desafio — situação pelas notas':['Crie uma função que receba três notas, calcule a média e retorne a situação indicada.','Entregue o código com os três caminhos e testes para aprovado, recuperação e reprovado.'],
'Atividade — lambda':['Resolva os dois exercícios usando funções lambda.','Entregue as duas lambdas e uma chamada de teste para cada uma.'],
'Atividade — built-in':['Resolva os três exercícios usando as funções built-in apresentadas.','Entregue os códigos e exemplos de saída para maior/menor, soma/média e quantidade de letras.']};
slides.forEach(s=>{if(tasks[s.title])[s.task,s.deliverable]=tasks[s.title]});
