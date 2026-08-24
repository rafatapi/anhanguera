'use strict';
document.body.classList.add('js-course');
const tasks={
'Prática — maior ou igual':['Compare as idades 18 e 16 com o limite 18 usando > e >=.','Entregue o código, os quatro resultados booleanos e explique o efeito do sinal de igualdade.'],
'Atividade — compra possível':['Use preco = 80 e saldo = 100 para decidir se a compra pode ser realizada.','Entregue o código com a comparação saldo >= preco e a mensagem exibida para aprovação ou recusa.'],
'Questões — lógica e if':['Responda às quatro perguntas sobre &&, ||, ! e if.','Entregue respostas curtas, explicando a condição necessária em cada caso.'],
'Atividade — desconto':['Conceda desconto quando valorCompra >= 300 ou clienteVip for true.','Entregue o código com || e teste os valores fornecidos, informando a mensagem resultante.'],
'Questões — condicionais':['Responda às quatro perguntas sobre os caminhos condicionais e a saída no HTML.','Entregue respostas justificadas e os dois comandos usados para localizar e atualizar o elemento.'],
'Desafio — situação do aluno':['Classifique o aluno em aprovado, recuperação ou reprovado usando nota e frequência.','Entregue HTML e JavaScript com operadores relacionais, lógicos, if/else if/else e resultado na página.']};
slides.forEach(s=>{if(tasks[s.title])[s.task,s.deliverable]=tasks[s.title]});
