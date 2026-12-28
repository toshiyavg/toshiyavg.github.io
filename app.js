const projects = [
  {
    id:'widget', category:'AI', label:'AI & automation', title:'AI Widget Builder',
    summary:'Three ways to build a batch of dashboard widgets, with a pilot goal of halving creation time.',
    problem:'Many reporting requests call for several variations of the same widget. Starting each one from scratch meant repeating the same setup.',
    work:'I designed a batch workflow with three starting points. An analyst could enter the details manually, edit an AI draft or use requirements from an existing HaloPSA project.',
    takeaway:'The pilot aimed to reduce creation time from 30 minutes to 15 minutes per widget. The calculator shows what reaching that target would mean for a batch.',
    demo:['Model the pilot target','Widgets in a batch',1,60,12,1,n=>n/2+' hours at baseline → '+n/4+' hours at target','Projected time only. The 50% reduction was a pilot target.']
  },
  {
    id:'margin', category:'BI', label:'Business intelligence', title:'Service agreement profitability',
    summary:'A way for service managers to compare margins and trace the numbers back to their source.',
    problem:'A service agreement can bring in steady revenue and still cost more to deliver than expected. Managers needed a way to compare agreements on the same terms.',
    work:'I worked with the product team on agreement reporting and checked the figures against accounting and service records using SQL and API tests. I also built dashboards covering ticketing, monitoring, backups and security, and designed monthly executive summaries.',
    takeaway:'When two totals disagree, I compare the source records, API response and SQL output before looking at how the dashboard displays the result.',
    demo:['Explore a sample agreement','Monthly delivery cost',1000,12000,6500,250,n=>((10000-n)/100).toFixed(1)+'% gross margin','Example monthly revenue is $10,000. Margin equals revenue less delivery cost, divided by revenue.','$']
  },
  {
    id:'scope',category:'AI',label:'AI & automation',title:'From a request to a project scope',
    summary:'A draft that helps an analyst decide what to reuse, what to build and what to ask the client.',
    problem:'A request like “show me how quickly we respond” leaves important details open. Which tickets count? Do weekends count? What qualifies as a first response?',
    work:'I designed a workflow that checks feasibility, suggests existing dashboards or widgets and drafts a scope. The AI has read-only access to client systems. An analyst reviews the draft and checks the acceptance criteria with the client.',
    takeaway:'I also proposed ranking incoming tickets by age, client priority and risk of cancellation. That decision is separate from defining the scope.',
    choices:['First response time','Agreement margins','Ticket backlog'],
    answers:['Confirm business hours and whether automated replies count. Compare first human responses with timestamps on sample tickets.','Agree on included costs, billing period and credits. Reconcile a sample agreement with accounting records.','Define open and waiting statuses, pick a cutoff time and check the count against the ticket queue.']
  },
  {
    id:'capacity',category:'Team',label:'Team leadership',title:'Planning for 30 days of demand',
    summary:'Comparing staffing options while keeping existing client work covered during a team reorganization.',
    problem:'With five analysts handling about 200 projects a month, a count alone tells me little about the work ahead. A single integration can take more time than several report changes.',
    work:'I built a 30-day forecast to compare staffing options. I use incoming ticket volume, effort estimates and the time similar work took to plan coverage. A joint daily meeting gives both teams a place to flag dependencies and coordinate handoffs.',
    takeaway:'I also created a four-week onboarding program with a 17-item checklist and handover guide, and wrote 90-day development plans for forward-deployed engineers around five core skills.',
    demo:['Try a staffing scenario','Average hours per project',1,6,3,0.25,n=>{const gap=600-200*n;return gap===0?'Demand matches capacity':Math.abs(gap)+' hours '+(gap>0?'available':'over capacity')},'Illustrative assumptions only. Five analysts × 120 available hours each, against 200 projects. This is a simplified example, not an internal forecast.']
  },
  {
    id:'tickets',category:'AI',label:'AI & automation',title:'Ticket workflows in HaloPSA',
    summary:'Tracking AI delivery alongside service requests while keeping each queue easy to read.',
    problem:'Service tickets and AI projects move through different stages. We needed both in one system without losing sight of which projects needed attention.',
    work:'I designed an agent for routine ticket handling, configured its HaloPSA account, API application and routing rule, and mapped AI projects to a dedicated ticket type. I rebuilt our dashboard on live HaloPSA data and defined five project health statuses.',
    takeaway:'I investigated escalations and cancellations to check whether delays or automatic ticket closures had contributed. I also documented which client dataset changes need written approval.',
    choices:['New','On track','Off track','At risk','On hold'],
    answers:['Check the brief and confirm ownership.','Review the next milestone at the usual check-in.','Agree on a recovery plan and reset expectations with the client.','Identify the dependency that could affect delivery and agree on a mitigation.','Record the reason for the pause and when to revisit it.']
  },
  {
    id:'migration',category:'BI',label:'Business intelligence',title:'BrightGauge Migration App',
    summary:'Helping clients prepare their dashboards for a self-service move to MSPbots.',
    problem:'Two dashboards can look alike and still use different filters, connections and calculations. Preparing a migration means understanding those details first.',
    work:'I identified the permissions and dashboard settings clients would need for self-service migration. I tracked completed migrations and turnaround times so we could plan how much work the team could take on.',
    takeaway:'The checks below illustrate how I would verify a migration using a known reporting period. They use no client credentials or production systems.',
    checklist:['Confirm access to the source dashboards','Record date ranges, filters and time zones','Map the source metrics to the destination','Compare totals for a closed reporting period']
  }
];
const one=selector=>document.querySelector(selector);
const cards=one('#cards'), modal=one('dialog'), detail=one('#detail');
function render(filter){
  cards.replaceChildren();
  const showArtifact = filter === 'All' || filter === 'AI';
  one('#onboarding').hidden = !showArtifact;
  const visible=projects.filter(p=>filter==='All'||p.category===filter);
  for(const p of visible){
    const button=document.createElement('button');
    button.className='card';
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML='<img width="560" height="292" alt="" src="assets/'+p.id+'.svg"><small>'+p.label+'</small><strong>'+p.title+'<span aria-hidden="true">↗</span></strong><span class="summary">'+p.summary+'</span>';
    button.onclick=()=>openProject(p);
    cards.append(button);
  }
  one('#count').textContent=visible.length + Number(showArtifact) + (visible.length === 1 && !showArtifact ? ' project shown' : ' projects shown');
}
function openProject(p){
  one('#caseType').textContent=p.label;
  detail.innerHTML='<h2 id="caseTitle">'+p.title+'</h2><p>'+p.problem+'</p><h3>'+(p.section || 'My role')+'</h3><p>'+p.work+'</p><p>'+p.takeaway+'</p>';
  const block=document.createElement('div');
  block.className='demo';
  block.innerHTML='<small>Interactive example</small>';
  detail.append(block);
  if(p.demo){
    const [title,name,min,max,start,step,calc,description,prefix='']=p.demo;
    block.innerHTML+='<h3>'+title+'</h3><label for="value">'+name+' · <span id="amount"></span></label><input type="range" id="value" min="'+min+'" max="'+max+'" step="'+step+'" value="'+start+'"><output for="value"></output><p>'+description+'</p>';
    const slider=one('#value');
    slider.oninput=()=>{
      const n=Number(slider.value);
      one('#amount').textContent=prefix+n.toLocaleString('en-US');
      one('output').textContent=calc(n);
    };
    slider.oninput();
  } else if(p.choices){
    block.innerHTML+='<label for="choice">'+(p.id==='scope'?'Sample reporting request':p.id==='onboarding'?'Sample ticket stage':'Sample project status')+'</label><select id="choice">'+p.choices.map(c=>'<option>'+c+'</option>').join('')+'</select><p aria-live="polite"></p>';
    const select=one('#choice');
    select.onchange=()=>block.querySelector('p').textContent=p.answers[select.selectedIndex];
    select.onchange();
  } else {
    block.innerHTML+='<h3>Sample migration checklist</h3>'+p.checklist.map(c=>'<label><input type="checkbox"> '+c+'</label>').join('')+'<output></output>';
    block.onchange=()=>one('output').textContent=block.querySelectorAll(':checked').length+' of '+p.checklist.length+' checks complete';
    block.onchange();
  }
  modal.showModal();
  modal.scrollTop=0;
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
one('#onboarding').onclick=()=>openProject({
  id:'onboarding', label:'AI & automation · Pilot', title:'Microsoft 365 Onboarding Agent',
  problem:'A new hire needs an account, but the ticket may be missing a job title or access details. How can a service desk collect the missing information without repeating work when the requester replies?',
  section:'How the pilot worked',
  work:'The agent checked the request, prepared a plan and drafted a single follow-up for missing details. A technician approved the plan and each client message. When the reply arrived, the agent resumed the original ConnectWise ticket.',
  takeaway:'The team tested the full workflow in a dry run with simulated Microsoft 365 account changes. This example illustrates the decision points without connecting to any client system.',
  choices:['A new request arrives','Details are missing','The requester replies','The plan is ready'],
  answers:['Validate the request and prepare a plan for technician review.','Group the open questions into one message for the technician to approve.','Continue from the existing ticket and check what has already been done.','Review the proposed changes before simulating account setup and verifying the result.']
});
render('All');
