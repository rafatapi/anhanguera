'use strict';
const tasks={
'Atividade — represente os conjuntos':['Represente B e C por lei de formação e por diagramas de Venn; depois compare seus elementos.','Entregue as duas leis, os dois diagramas e informe se há elementos em comum.'],
'Atividade — pertinência':['Resolva as três sequências usando corretamente os símbolos ∈ e ∉.','Entregue todas as relações marcadas como verdadeiras ou falsas.'],
'Atividade — universo':['Defina um universo que contenha A e B e encontre os elementos externos aos dois conjuntos.','Entregue U por extensão e o conjunto dos elementos que não pertencem nem a A nem a B.'],
'Atividade — subconjuntos':['Avalie as quatro relações entre A, B e C.','Entregue V ou F para cada relação e justifique comparando os elementos.'],
'Atividade — união e interseção':['Calcule as três operações propostas.','Entregue os conjuntos resultantes, sem repetir elementos.'],
'Desafio — três conjuntos':['Resolva as duas expressões por etapas, respeitando os parênteses.','Entregue os resultados intermediários e o conjunto final de cada expressão.']};
slides.forEach(s=>{if(tasks[s.title])[s.task,s.deliverable]=tasks[s.title]});
