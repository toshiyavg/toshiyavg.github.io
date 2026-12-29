const projects = [
  {
    id:'widget', live:true, category:'AI', label:'AI & automation', title:'AI Widget Builder',
    summary:'<b>500 hours saved.</b> The builder cut creation time in half, from 30 to 15 minutes per widget.',
    problem:'Many reporting requests call for several variations of the same widget. Starting each one from scratch meant repeating the same setup.',
    work:'I designed the builder so analysts can start a batch three ways. They can enter details themselves, edit an AI draft or pull requirements from a HaloPSA project.',
    takeaway:'We met the pilot goal. Each widget took 15 minutes instead of 30, a 50% reduction that saved 500 hours. The calculator uses that 15-minute difference to estimate savings for a sample batch.',
  },
  {
    id:'margin', category:'BI', label:'Business intelligence', title:'Service agreement profitability',
    summary:'A way for service managers to compare margins and trace the numbers back to their source.',
    problem:'A service agreement can bring in steady revenue and still cost more to deliver than expected. Managers needed a way to compare agreements on the same terms.',
    work:'I worked with the product team on agreement reporting and checked the figures against accounting and service records using SQL and API tests. I also built dashboards covering ticketing, monitoring, backups and security, and designed monthly executive summaries.',
    takeaway:'When two totals disagree, I compare the source records, API response and SQL output before looking at how the dashboard displays the result.',
  },
  {
    id:'scope', live:true,category:'AI',label:'AI & automation',title:'From a request to a project scope',
    summary:'A draft that helps an analyst decide what to reuse, what to build and what to ask the client.',
    problem:'A request like “show me how quickly we respond” leaves important details open. Which tickets count? Do weekends count? What qualifies as a first response?',
    work:'I designed a scoping agent with read-only access to client systems. It checks feasibility, looks for dashboards or widgets we can reuse and drafts the scope. An analyst reviews the draft and checks the acceptance criteria with the client.',
    takeaway:'The scope defines what we’ll deliver. Separately, I proposed ranking requests by age, client priority and cancellation risk.',
  },
  {
    id:'capacity',category:'Team',label:'Team leadership',title:'Planning for 30 days of demand',
    summary:'Comparing staffing options while keeping existing client work covered during a team reorganization.',
    problem:'With five analysts handling about 200 projects a month, a count alone tells me little about the work ahead. A single integration can take more time than several report changes.',
    work:'I built a 30-day forecast to compare staffing options. I use incoming ticket volume, effort estimates and the time similar work took to plan coverage. A joint daily meeting gives both teams a place to flag dependencies and coordinate handoffs.',
    takeaway:'I also created a four-week onboarding program with a 17-item checklist and handover guide, and wrote 90-day development plans for forward-deployed engineers around five core skills.',
  },
  {
    id:'tickets', live:true,category:'AI',label:'AI & automation',title:'Ticket workflows in HaloPSA',
    summary:'Tracking AI delivery alongside service requests while keeping each queue easy to read.',
    problem:'Service tickets and AI projects move through different stages. We needed both in one system without losing sight of which projects needed attention.',
    work:'I designed an agent for routine ticket handling, configured its HaloPSA account, API application and routing rule, and mapped AI projects to a dedicated ticket type. I rebuilt our dashboard on live HaloPSA data and defined five project health statuses.',
    takeaway:'I investigated escalations and cancellations to check whether delays or automatic ticket closures had contributed. I also documented which client dataset changes need written approval.',
  },
  {
    id:'migration', live:true,category:'BI',label:'Business intelligence',title:'BrightGauge Migration App',
    summary:'Helping clients prepare their dashboards for a self-service move to MSPbots.',
    problem:'Two dashboards can look alike and still use different filters, connections and calculations. Preparing a migration means understanding those details first.',
    work:'I led work on the self-service migration from BrightGauge to MSPbots and identified the permissions and dashboard settings clients need. I tracked completed migrations and turnaround times so we could plan how much work the team could take on.',
    takeaway:'The checks in the demo illustrate how I would verify a migration using a known reporting period. They use no client credentials or production systems.',
  },
];
const triage={
  id:'triage', label:'AI & automation · Pilot', title:'AI Ticket Triage',
  problem:'A request for mailbox access and a report of a mailbox outage can sound similar. They call for different ticket types, and the right service agreement depends on the client.',
  work:'I designed the initial workflow for Autotask, ConnectWise and HaloPSA, then handed it over to the development team. The agent uses the ticket text, client records, classification rules and past tickets to recommend a board, ticket type, subtype, status and service agreement.',
  takeaway:'In the pilot, the agent applies its recommendations automatically. Staff give feedback after the update. Try the two mailbox examples to see how a missing inbox name changes the status while the same team keeps the ticket.'
};
const one=selector=>document.querySelector(selector);
const cards=one('#cards'), modal=one('dialog'), detail=one('#detail');
function render(filter){
  cards.replaceChildren();
  const featured=filter==='All'||filter==='AI'?3:0;
  one('.featuredProjects').hidden=!featured;
  const visible=projects.filter(p=>filter==='All'||p.category===filter);
  for(const p of visible){
    const button=document.createElement('button');
    button.className='card';
    button.dataset.project=p.id;
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML='<img width="560" height="292" alt="" src="assets/'+p.id+'.svg"><small>'+p.label+(p.live?' <span class="live">Live</span>':'')+'</small><strong>'+p.title+'<span aria-hidden="true">↗</span></strong><span class="summary">'+p.summary+'</span>';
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
  id:'onboarding', live:true, label:'AI & automation · ConnectWise', title:'Microsoft 365 Onboarding Agent',
  problem:'A new hire needs an account, but the ticket may be missing a job title or access details. How can a service desk collect the missing information without repeating work when the requester replies?',
  section:'How I designed the handoff',
  work:'I designed the agent to handle onboarding requests in Claude sessions. It asks for any missing details in a single follow-up. When the requester replies, the agent resumes the original ConnectWise ticket and prepares an account plan. A technician approves the plan and each message.',
  takeaway:'Before going live, we tested the full workflow in a dry run with simulated Microsoft 365 account changes. The demo recreates that test. Try the extra access scenario to see how a technician can catch an unnecessary group membership.',
};

const delivery={
  id:'delivery', live:true, label:'AI & automation · Claude', title:'Professional Services Delivery Kit',
  problem:'A client asks for a report on overdue tickets. The chart looks right, but does clicking a bar bring up the same tickets the chart counted?',
  section:'What I built with the team',
  work:'I led development of the Delivery Kit and mapped six stages of a reporting request. In a Claude session, the agent reads the ticket, drafts a plan, helps build the report in MSPbots, checks the results, captures five views and drafts the closing note. Analysts can also run a single stage to investigate a number that looks wrong.',
  takeaway:'The kit cut hands-on analyst time for reporting work by 80%. Analysts still approve changes in HaloPSA and MSPbots. The kit checks the saved result, reruns QA after each fix and waits for approval before closing the task.'
};
for(const b of document.querySelectorAll('[data-architecture]')){
  b.onclick=()=>openProject(({delivery,onboarding,triage})[b.dataset.architecture],'architecture');
}
function openProject(p,initial='play'){
  const flow=workflows[p.id];
  one('#caseType').textContent=p.label+(p.live?' · Live project':'');
  detail.innerHTML=`
    <h2 id="caseTitle">${p.title}</h2>
    <div class="modes">
      <button aria-pressed="true" aria-controls="play">Try it</button>
      ${flow?'<button aria-pressed="false" aria-controls="architecture">Architecture</button>':''}
      ${p===delivery?'<button aria-pressed="false" aria-controls="map">Capabilities</button>':''}
      <button aria-pressed="false" aria-controls="story">Case study</button>
      <button id="reset"><span aria-hidden="true">↺</span> Reset</button>
    </div>
    <section id="play" aria-label="Project simulation">
      <div id="lab"></div>
      <p class="disclaimer">Simulation with sample data. Everything runs in your browser.</p>
    </section>
    ${flow?'<section hidden id="architecture" aria-label="Workflow architecture"></section>':''}
    ${p===delivery?'<section hidden id="map" aria-label="Delivery Kit capability map"></section>':''}
    <section hidden id="story"><h3>The challenge</h3><p>${p.problem}</p>
      <h3>${p.section || 'My role'}</h3><p>${p.work}</p><p>${p.takeaway}</p>
    </section>`;
  const reset=one('#reset');
  if(flow) mountArchitecture(one('#architecture'),flow);
  if(p===delivery) mountMap(one('#map'));
  const modes=detail.querySelectorAll('.modes [aria-controls]');
  for(const button of modes) button.onclick=()=>{
    const target=button.getAttribute('aria-controls');
    for(const b of modes) b.setAttribute('aria-pressed',String(b===button));
    for(const section of detail.querySelectorAll('section')) section.hidden=section.id!==target;
    reset.hidden=target!=='play';
    const route=target==='play'?'demo':target;
    history.replaceState(null,'','#'+route+'/'+p.id);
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
  detail.querySelector('[aria-controls="'+initial+'"]').click();
}
modal.onclose=()=>{
  if(/^#(demo|architecture|story|map)\//.test(location.hash)) history.replaceState(null,'','#work');
};
function openSharedDemo(){
  const match=location.hash.match(/^#(demo|architecture|story|map)\/([a-z]+)$/);
  if(!match || modal.open)return;
  const [,route,id]=match;
  const p=[delivery,onboarding,triage,...projects].find(p=>p.id===id);
  if(!p || (route==='architecture'&&!workflows[id]) || (route==='map'&&p!==delivery))return;
  const card=one('#'+p.id) || cards.querySelector('[data-project="'+p.id+'"]');
  (card || one('#work')).scrollIntoView({behavior:'instant'});
  card?.focus({preventScroll:true});
  openProject(p,route==='demo'?'play':route);
}
one('#triage').onclick=()=>openProject(triage);
one('#delivery').onclick=()=>openProject(delivery);
one('#onboarding').onclick=()=>openProject(onboarding);
render('All');
openSharedDemo();
window.addEventListener('hashchange',openSharedDemo);
