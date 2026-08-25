'use strict';
const jsTasks={
'Atividade — pesquisa sobre JavaScript':['Em dupla, pesquise a criação, o objetivo inicial, as diferenças para Java, usos atuais, Node.js e dois frameworks ou bibliotecas.','Entregue respostas numeradas, com as fontes consultadas.'],
'Atividade — tipos e variáveis':['Classifique os valores, explique let e const e valide os nomes de variáveis apresentados.','Entregue as respostas justificando os nomes inválidos.'],
'Atividade — operações':['Resolva as operações, compare a precedência e analise a concatenação entre texto e número.','Entregue cada resultado acompanhado de uma explicação curta.']};
slides.forEach(slide=>{if(jsTasks[slide.title]){[slide.task,slide.deliverable]=jsTasks[slide.title];}});
