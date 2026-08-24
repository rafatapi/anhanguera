'use strict';
const pythonTasks={
  'Questões de fixação':['Responda às quatro perguntas comparando as estruturas de repetição.','Entregue respostas curtas e justificadas, citando quando usar cada comando.'],
  'Atividade — for':['Desenvolva um programa que mostre os números de 1 até 10 usando apenas for e range().','Entregue o código Python e a saída esperada, com um número em cada linha.'],
  'Atividade — while':['Desenvolva um programa que conte de 0 até 5 usando apenas while.','Entregue o código com inicialização, condição e incremento, além da saída esperada.'],
  'Atividade — break e continue':['Desenvolva um laço de 1 até 10 que pule o 3 e pare ao chegar no 5.','Entregue o código usando continue e break e informe a sequência exibida.'],
  'Desafio — tabuada':['Leia um número inteiro e gere sua tabuada de 1 até 10 usando um único for.','Entregue o código e um exemplo de saída no formato “2 x 3 = 6”.'],
  'Desafio — senha':['Implemente uma validação da senha “1234” com no máximo três tentativas.','Entregue o código e explique quando aparecem “Acesso liberado” e “Acesso bloqueado”.']
};
slides.forEach(slide=>{if(pythonTasks[slide.title]){[slide.task,slide.deliverable]=pythonTasks[slide.title];}});
