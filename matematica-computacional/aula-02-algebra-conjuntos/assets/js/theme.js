'use strict';
const tasks={
'Atividade — complemento relativo':['Resolva as três diferenças relativas, incluindo a interseção final do terceiro item.','Entregue cada operação por etapas e seus conjuntos resultantes.'],
'Atividade — diferença simétrica':['Calcule as três diferenças simétricas pela união das diferenças relativas.','Entregue A−B, B−A e o resultado final de cada exercício.'],
'Atividade — alunos e cursos':['Construa uma relação R associando os alunos aos cursos escolhidos.','Entregue R como conjunto de pares ordenados e preserve a ordem (aluno, curso).'],
'Desafio — recomendações':['Defina usuários, filmes e a relação de recomendações no formato (usuário, filme).','Entregue os conjuntos U, F e R e um código Python que os exiba.']};
slides.forEach(s=>{if(tasks[s.title])[s.task,s.deliverable]=tasks[s.title]});
