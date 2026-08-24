'use strict';
const activitySections=new Set(['Fixação','Prática','Atividade','Desafio']);
const preparedSlides=[];
slides.forEach((slide,index)=>{
  const isActivity=activitySections.has(slide.section);
  const previousIsActivity=index>0&&activitySections.has(slides[index-1].section);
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
