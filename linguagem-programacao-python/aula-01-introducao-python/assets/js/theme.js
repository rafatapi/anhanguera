'use strict';
const pythonTasks={
'Atividade — interpretador humano':['Acompanhe a execução linha por linha e determine o valor atual de x.','Entregue os quatro valores na ordem em que aparecem.'],
'Atividade — qual é o tipo?':['Classifique cada valor como int, float, str ou bool.','Entregue uma classificação para cada um dos seis valores.'],
'Atividade — caça ao erro':['Identifique os três erros que impedem o código de funcionar corretamente.','Entregue o código corrigido e explique brevemente cada correção.'],
'Questões de fixação':['Responda às quatro perguntas usando os conceitos apresentados na aula.','Entregue respostas curtas e objetivas.']};
slides.forEach(slide=>{if(pythonTasks[slide.title]){[slide.task,slide.deliverable]=pythonTasks[slide.title];}});
