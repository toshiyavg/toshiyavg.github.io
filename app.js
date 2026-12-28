const projects = [
  {
    id:'widget', category:'AI', label:'AI & automation', title:'AI Widget Builder',
    summary:'Three ways to build a batch of dashboard widgets, with a pilot goal of halving creation time.',
    problem:'Many reporting requests call for several variations of the same widget. Starting each one from scratch meant repeating the same setup.',
    work:'I designed a batch workflow with three starting points. An analyst could enter the details manually, edit an AI draft or use requirements from an existing HaloPSA project.',
    takeaway:'The pilot aimed to reduce creation time from 30 minutes to 15 minutes per widget. The calculator shows what reaching that target would mean for a batch.',
  },
  {
    id:'margin', category:'BI', label:'Business intelligence', title:'Service agreement profitability',
    summary:'A way for service managers to compare margins and trace the numbers back to their source.',
    problem:'A service agreement can bring in steady revenue and still cost more to deliver than expected. Managers needed a way to compare agreements on the same terms.',
    work:'I worked with the product team on agreement reporting and checked the figures against accounting and service records using SQL and API tests. I also built dashboards covering ticketing, monitoring, backups and security, and designed monthly executive summaries.',
    takeaway:'When two totals disagree, I compare the source records, API response and SQL output before looking at how the dashboard displays the result.',
  },
  {
    id:'scope',category:'AI',label:'AI & automation',title:'From a request to a project scope',
    summary:'A draft that helps an analyst decide what to reuse, what to build and what to ask the client.',
    problem:'A request like “show me how quickly we respond” leaves important details open. Which tickets count? Do weekends count? What qualifies as a first response?',
    work:'I designed a workflow that checks feasibility, suggests existing dashboards or widgets and drafts a scope. The AI has read-only access to client systems. An analyst reviews the draft and checks the acceptance criteria with the client.',
    takeaway:'I also proposed ranking incoming tickets by age, client priority and risk of cancellation. That decision is separate from defining the scope.',
  },
  {
    id:'capacity',category:'Team',label:'Team leadership',title:'Planning for 30 days of demand',
    summary:'Comparing staffing options while keeping existing client work covered during a team reorganization.',
    problem:'With five analysts handling about 200 projects a month, a count alone tells me little about the work ahead. A single integration can take more time than several report changes.',
    work:'I built a 30-day forecast to compare staffing options. I use incoming ticket volume, effort estimates and the time similar work took to plan coverage. A joint daily meeting gives both teams a place to flag dependencies and coordinate handoffs.',
    takeaway:'I also created a four-week onboarding program with a 17-item checklist and handover guide, and wrote 90-day development plans for forward-deployed engineers around five core skills.',
  },
  {
    id:'tickets',category:'AI',label:'AI & automation',title:'Ticket workflows in HaloPSA',
    summary:'Tracking AI delivery alongside service requests while keeping each queue easy to read.',
    problem:'Service tickets and AI projects move through different stages. We needed both in one system without losing sight of which projects needed attention.',
    work:'I designed an agent for routine ticket handling, configured its HaloPSA account, API application and routing rule, and mapped AI projects to a dedicated ticket type. I rebuilt our dashboard on live HaloPSA data and defined five project health statuses.',
    takeaway:'I investigated escalations and cancellations to check whether delays or automatic ticket closures had contributed. I also documented which client dataset changes need written approval.',
  },
  {
    id:'migration',category:'BI',label:'Business intelligence',title:'BrightGauge Migration App',
    summary:'Helping clients prepare their dashboards for a self-service move to MSPbots.',
    problem:'Two dashboards can look alike and still use different filters, connections and calculations. Preparing a migration means understanding those details first.',
    work:'I identified the permissions and dashboard settings clients would need for self-service migration. I tracked completed migrations and turnaround times so we could plan how much work the team could take on.',
    takeaway:'The checks in the demo illustrate how I would verify a migration using a known reporting period. They use no client credentials or production systems.',
  }
];
const one=selector=>document.querySelector(selector);
const cards=one('#cards'), modal=one('dialog'), detail=one('#detail');
function render(filter){
  cards.replaceChildren();
  const featured=filter==='All'||filter==='AI'?2:0;
  one('.featuredProjects').hidden=!featured;
  const visible=projects.filter(p=>filter==='All'||p.category===filter);
  for(const p of visible){
    const button=document.createElement('button');
    button.className='card';
    button.dataset.project=p.id;
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML='<img width="560" height="292" alt="" src="assets/'+p.id+'.svg"><small>'+p.label+'</small><strong>'+p.title+'<span aria-hidden="true">↗</span></strong><span class="summary">'+p.summary+'</span>';
    button.insertAdjacentHTML('beforeend','<span class="tryLink">'+demos[p.id].cta+' <span aria-hidden="true">→</span></span>');
    button.onclick=()=>openProject(p);
    cards.append(button);
  }
  one('#count').textContent=visible.length + featured + (visible.length === 1 && !featured ? ' project shown' : ' projects shown');
}
one('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
document.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  render(btn.dataset.filter);
});
const onboarding={
  id:'onboarding', label:'AI & automation · Pilot', title:'Microsoft 365 Onboarding Agent',
  problem:'A new hire needs an account, but the ticket may be missing a job title or access details. How can a service desk collect the missing information without repeating work when the requester replies?',
  section:'How the pilot worked',
  work:'The agent checked the request, prepared a plan and drafted a single follow-up for missing details. A technician approved the plan and each client message. When the reply arrived, the agent resumed the original ConnectWise ticket.',
  takeaway:'The team tested the full workflow in a dry run with simulated Microsoft 365 account changes. This example illustrates the decision points without connecting to any client system.',
};

const delivery={
  id:'delivery', label:'AI & automation · Claude', title:'Professional Services Delivery Kit',
  problem:'A client asks for a report on overdue tickets. The chart looks right, but does clicking a bar bring up the same tickets the chart counted?',
  section:'How the kit works',
  work:'I mapped out six stages for a reporting request. Claude reads the ticket, drafts a plan, helps build the report in MSPbots, checks the results, captures five views and prepares the closing note. An analyst can also use just one stage, like investigating a number that looks wrong.',
  takeaway:'The analyst reviews proposed changes before they go into HaloPSA or MSPbots. The kit checks what was saved, repeats QA after a fix and waits for approval before closing the task.'
};
function openProject(p){
  one('#caseType').textContent=p.label;
  detail.innerHTML=`
    <h2 id="caseTitle">${p.title}</h2>
    <div class="modes">
      <button aria-pressed="true" aria-controls="play">Try it</button>
      ${p===delivery?'<button aria-pressed="false" aria-controls="map">Capabilities</button>':''}
      <button aria-pressed="false" aria-controls="story">Case study</button>
      <button id="reset"><span aria-hidden="true">↺</span> Reset</button>
    </div>
    <section id="play" aria-label="Project simulation">
      <div id="lab"></div>
      <p class="disclaimer">Simulation with sample data. Everything runs in your browser.</p>
    </section>
    ${p===delivery?'<section hidden id="map" aria-label="Delivery Kit capability map"></section>':''}
    <section hidden id="story"><h3>The challenge</h3><p>${p.problem}</p>
      <h3>${p.section || 'My role'}</h3><p>${p.work}</p><p>${p.takeaway}</p>
    </section>`;
  const reset=one('#reset');
  if(p===delivery) mountMap(one('#map'));
  const modes=detail.querySelectorAll('[aria-controls]');
  for(const button of modes) button.onclick=()=>{
    const target=button.getAttribute('aria-controls');
    for(const b of modes) b.setAttribute('aria-pressed',String(b===button));
    for(const section of detail.querySelectorAll('section')) section.hidden=section.id!==target;
    reset.hidden=target!=='play';
    modal.scrollTop=0;
  };
  function start(){
    const lab=one('#lab');
    lab.className=p.id;
    lab.innerHTML='<div class="screen"></div><div class="desk"></div>';
    demos[p.id].mount(lab.querySelector('.screen'),lab.querySelector('.desk'));
    modal.scrollTop=0;
  }
  reset.onclick=start;
  start();
  modal.showModal();
  modal.scrollTop=0;
  history.replaceState(null,'','#demo/'+p.id);
}
modal.onclose=()=>{
  if(location.hash.startsWith('#demo/')) history.replaceState(null,'','#work');
};
function openSharedDemo(){
  const p=[delivery,onboarding,...projects].find(p=>location.hash==='#demo/'+p.id);
  if(!p || modal.open)return;
  const card=one('#'+p.id) || cards.querySelector('[data-project="'+p.id+'"]');
  (card || one('#work')).scrollIntoView({behavior:'instant'});
  card?.focus({preventScroll:true});
  openProject(p);
}
one('#delivery').onclick=()=>openProject(delivery);
one('#onboarding').onclick=()=>openProject(onboarding);
render('All');
openSharedDemo();
window.addEventListener('hashchange',openSharedDemo);
