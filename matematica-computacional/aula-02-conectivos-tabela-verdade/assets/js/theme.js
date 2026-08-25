'use strict';
document.body.classList.add('math-truth');
const tableStyle=document.createElement('style');
tableStyle.textContent='body.math-truth .slide:has(.truth-table){padding-top:18px!important;padding-bottom:18px!important}body.math-truth .slide:has(.truth-table) h2{font-size:clamp(42px,4.8vw,66px)!important}body.math-truth .truth-table{margin-top:8px!important;border-spacing:5px!important;font-size:clamp(27px,2.5vw,36px)!important}body.math-truth .truth-table td{padding:2px!important}';
document.head.append(tableStyle);
const tasks={
'Prática — escreva a sentença':['Represente a regra de acesso com duas proposições e o conectivo adequado.','Entregue a definição de P e Q e a sentença simbólica completa.'],
'Atividade — situações lógicas':['Transforme as quatro regras apresentadas em sentenças lógicas.','Entregue as proposições identificadas e cada expressão usando AND, OR ou NOT.'],
'Desafio — condições agrupadas':['Escreva as duas regras compostas respeitando os agrupamentos indicados pelos parênteses.','Entregue as expressões e explique qual condição externa controla cada grupo.'],
'Questões — conectivos':['Responda às quatro perguntas usando as tabelas-verdade.','Entregue respostas curtas e justificadas com V ou F quando necessário.'],
'Atividade — desconto online':['Implemente o algoritmo de desconto: 10% para VIP ou compra acima de R$300; 5% nos demais casos.','Entregue o pseudocódigo com condição, conectivo e os dois caminhos.'],
'Atividade — regras combinadas':['Escolha uma das três situações e transforme a regra em algoritmo.','Entregue as proposições, a condição agrupada e os resultados de cada caminho.'],
'Desafio — três algoritmos':['Implemente um algoritmo para cada uma das três situações finais.','Entregue três soluções completas com condições, conectivos e mensagem de resultado.']};
slides.forEach(s=>{if(tasks[s.title])[s.task,s.deliverable]=tasks[s.title]});
