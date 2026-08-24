'use strict';
document.body.classList.add('js-course');
const tasks={
'Atividade — números pares':['Crie um for que mostre os números pares de 2 até 20, avançando de dois em dois.','Entregue o código JavaScript e a sequência completa exibida no Console.'],
'Atividade — contagem na página':['Crie uma página que mostre os números de 1 até 10, um por linha.','Entregue HTML e JavaScript usando for, getElementById e innerHTML.'],
'Atividade — tabuada de 7':['Gere a tabuada de 7, do multiplicador 1 até 10, dentro da página.','Entregue HTML e JavaScript e mostre a saída no formato “7 x 3 = 21”.'],
'Atividade — limite de tentativas':['Use while para controlar um máximo de três tentativas.','Entregue o código com inicialização, condição e atualização da variável de controle.'],
'Desafio — pares até N':['Leia um número N e mostre somente os números pares entre 0 e N.','Entregue uma página com input, botão, resultado e JavaScript de repetição.']};
slides.forEach(s=>{if(tasks[s.title])[s.task,s.deliverable]=tasks[s.title]});
