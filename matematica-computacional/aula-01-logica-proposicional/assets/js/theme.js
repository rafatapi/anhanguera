'use strict';
slides.find(slide=>slide.title==='Introdução à lógica').image='../images/aula-1-laranja.png';
slides.find(slide=>slide.title==='Lógica proposicional').image='../images/aula-2-laranja.png';
slides.find(slide=>slide.title==='Proposições compostas').image='../images/aula-3-laranja.png';
const mathTasks={
  'Fixação — Aula 1':['Responda às três perguntas e descreva a lógica de verificação de idade.','Entregue três respostas justificadas e um passo a passo com condição, decisão e resultado.'],
  'Identifique':['Classifique cada frase como proposição simples ou não.','Para cada frase, escreva a classificação e justifique usando valor lógico ou presença de conectivo.'],
  'Fixação — Aula 2':['Responda às perguntas e crie quatro proposições simples.','Entregue as respostas explicadas e quatro frases classificadas como verdadeiras ou falsas.'],
  'Pratique E e OU':['Calcule o valor lógico de cada expressão com E ou OU.','Informe os valores de P e Q, aplique o operador e apresente o resultado final V ou F.'],
  'Pratique a negação':['Determine o valor de P e depois calcule ¬P em cada item.','Entregue P e ¬P para as três proposições, usando V ou F.'],
  'Fixação final':['Resolva as expressões combinadas na ordem indicada pelos parênteses.','Mostre cada etapa, os valores de P, Q e R e o resultado final de cada expressão.']
};
slides.forEach(slide=>{if(mathTasks[slide.title]){[slide.task,slide.deliverable]=mathTasks[slide.title];}});
