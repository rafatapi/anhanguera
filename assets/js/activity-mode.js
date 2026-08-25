'use strict';
const activitySections=new Set(['Fixação','Prática','Atividade','Desafio']);
const preparedSlides=[];
const coursePath=location.pathname.toLowerCase();
const generatedArt=coursePath.includes('matematica-computacional')
  ? ['../../assets/images/generated/conjuntos-logica.png','../../assets/images/generated/logica-proposicional.png']
  : coursePath.includes('linguagem-programacao-python')
    ? ['../../assets/images/generated/python-fluxo.png','../../assets/images/generated/dados-variaveis.png','../../assets/images/generated/fluxo-controle.png']
    : coursePath.includes('desenvolvimento-javascript')
      ? ['../../assets/images/generated/javascript-web.png','../../assets/images/generated/dados-variaveis.png','../../assets/images/generated/fluxo-controle.png']
      : [];
const seenSections=new Set();
let visualCount=0;
slides.forEach((slide,index)=>{
  const isActivity=activitySections.has(slide.section);
  const previousIsActivity=index>0&&activitySections.has(slides[index-1].section);
  const startsSection=!seenSections.has(slide.section);
  if(startsSection)seenSections.add(slide.section);
  if(generatedArt.length&&startsSection&&!isActivity&&index>1&&seenSections.size%3===0){
    preparedSlides.push({lesson:slide.lesson,section:slide.section,title:slide.title,image:generatedArt[visualCount%generatedArt.length],html:`<div class="chapter-copy"><p class="eyebrow">${slide.section}</p><h1>${slide.title}</h1><div class="visual-caption"><i></i><span>Conceito em foco</span></div></div>`});
    visualCount++;
  }
  if(isActivity&&!previousIsActivity){
    preparedSlides.push({lesson:slide.lesson,section:'Atividades',title:'Momento de praticar',activityDivider:true,html:`<div class="activity-intro"><span class="activity-kicker">Atividades</span><h1>Agora é com <strong>você.</strong></h1><p>Leia o enunciado, analise as condições e construa sua solução.</p><div class="activity-triangle" aria-hidden="true"></div></div>`});
  }
  if(isActivity){
    slide.activity=true;
    const task=slide.task||'Leia o enunciado e resolva todos os itens apresentados.';
    const deliverable=slide.deliverable||'Apresente a resposta e explique o raciocínio utilizado.';
    slide.html=`<div class="activity-shell"><span class="activity-badge">Atividade</span><div class="task-brief"><div><span>O que fazer</span><strong>${task}</strong></div><div><span>O que entregar ou responder</span><strong>${deliverable}</strong></div></div>${slide.html}</div>`;
  }
  preparedSlides.push(slide);
});
slides.splice(0,slides.length,...preparedSlides);
