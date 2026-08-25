'use strict';
const pythonTasks={
'Atividade — maior número':['Leia dois números e informe o maior, tratando também o caso de igualdade.','Entregue o código Python e três testes: primeiro maior, segundo maior e valores iguais.'],
'Atividade — idade':['Leia a idade e classifique a pessoa como maior ou menor de idade.','Entregue o código e testes com uma idade de cada categoria.'],
'Atividade — par ou ímpar':['Leia um número inteiro e determine se ele é par ou ímpar.','Entregue o código e testes com um número par e um ímpar.'],
'Atividade — login':['Leia usuário e senha e libere o acesso somente quando ambos estiverem corretos.','Entregue o código e exemplos de acesso liberado e negado.'],
'Questões de fixação':['Responda às quatro perguntas comparando as estruturas e os operadores.','Entregue respostas curtas, com um exemplo quando necessário.']};
slides.forEach(slide=>{if(pythonTasks[slide.title]){[slide.task,slide.deliverable]=pythonTasks[slide.title];}});
