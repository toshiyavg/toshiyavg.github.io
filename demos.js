// Standalone simulations. All inputs and records are illustrative.
const demos={};
const dollars=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const tag=text=>`<div class="tag">${text}</div>`;
const action=(label,id='next')=>`<button class="run" id="${id}">${label}<span aria-hidden="true">→</span></button>`;
function choices(label,items,id){
  return `<label class="field">${label}<select id="${id}">${items.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select></label>`;
}
function range(label,id,min,max,value,step=1){
  return `<label class="field" for="${id}">${label}<b id="${id}Value"></b></label>
    <input type="range" id="${id}" min="${min}" max="${max}" value="${value}" step="${step}">`;
}
function readRange(id,format=n=>n){
  const range=one('#'+id), n=Number(range.value);
  const value=format(n);
  one('#'+id+'Value').textContent=value;
  range.setAttribute('aria-valuetext',value);
  range.style.setProperty('--fill',100*(n-range.min)/(range.max-range.min)+'%');
  return n;
}
function stat(label,value){
  return `<div><span>${label}</span><strong>${value}</strong></div>`;
}
function report(text,good=true){
  return `<div class="report ${good?'good':'warn'}" role="status">${text}</div>`;
}

demos.onboarding={
  cta:'Try the simulation',
  mount(screen,desk){
    let step=0;
    desk.innerHTML=choices('Start with a ticket',['Missing job title & access','Complete request','Extra access in draft'],'scenario')+'<div id="review"></div>';
    const scenario=one('#scenario'), review=one('#review');
    scenario.onchange=()=>{step=scenario.selectedIndex?2:0;draw()};
    function draw(){
      const complete=!!scenario.selectedIndex;
      const audit=step===2 && scenario.selectedIndex===2;
      const labels=['Check request',complete?'Details supplied':'Collect details','Approve plan','Verify account','Confirm with requester'];
      const active=[1,1,2,4,5][step];
      screen.innerHTML=tag('ConnectWise  /  #1042')+`
        <div class="person"><span>MR</span><div><strong>Maya Reed</strong><div>${step<2?'Job title missing':'Sales analyst'}</div></div></div>
        <ol class="path">${labels.map((label,i)=>`<li class="${i<active?'done':i===active?'current':''}" ${i===active?'aria-current="step"':''}><span>${i<active?'✓':i+1}</span><b>${label}</b></li>`).join('')}</ol>`;
      const stages=[
        ['Review the follow-up','“Maya starts Monday. Can you set up her account?”','The agent needs two details. Review its draft before sending.','Hi, what’s Maya’s job title and which groups should she join?','Approve follow-up'],
        ['A reply came in','“Maya is a sales analyst. Please add her to Sales.”','The agent matched the reply to ticket #1042. It can pick up where it left off.','Job title and group confirmed.','Resume ticket'],
        ['Check the setup plan',complete?'“Maya starts Monday as a sales analyst. Please add her to Sales.”':'The request is complete.','You’re the technician. Review the planned changes before the agent runs them.','Create a Microsoft 365 account for Maya Reed, set her title to Sales analyst and add her to Sales.','Approve & simulate setup'],
        ['Verify the result','Account, job title and Sales membership all match the plan.','Review the agent’s final message.','Hi, Maya’s account is ready. I’ve confirmed she has access to the Sales group.','Approve confirmation'],
        ['Onboarding complete','Maya’s account passed all three checks.','The technician approved the setup and each outgoing message. No account was created and no messages were sent.',complete?'1 ticket · 2 approvals · No follow-up needed':'1 ticket · 3 approvals · 1 follow-up','Run again']
      ];
      const [heading,request,context,draft,button]=stages[step];
      const plan=audit?`<fieldset class="groups"><legend>Proposed group access</legend>
        <label><input type="checkbox" checked id="sales"> Sales</label>
        <label><input type="checkbox" checked id="finance"> Finance</label></fieldset><div id="feedback"></div>`:
        `<div class="note">${draft}</div>`;
      review.innerHTML=`<div class="reveal" aria-live="polite"><h3>${heading}</h3><p>${request}</p><p>${audit?'The agent proposed two groups for Maya’s new account. Keep only the access the requester asked for.':context}</p>
        ${plan}</div>${action(button)}`;
      one('#next').onclick=()=>{
        if(audit && (one('#finance').checked || !one('#sales').checked)){
          one('#feedback').innerHTML=report('Setup paused. Select Sales only. Finance needs separate approval.',false);
          one('#finance').focus();
          return;
        }
        step=step===4?(complete?2:0):step+1;
        draw();
        one('#next').focus({preventScroll:true});
        one('#next').scrollIntoView({block:'nearest'});
      };
    }
    draw();
  }
};

demos.widget={
  cta:'Build a sample chart',
  mount(screen,desk){
    const series=[
      ['Tickets resolved',[21,38,28,44,31,46,39,54],'tickets'],
      ['First response time',[42,29,36,30,18,24,22,16],'min'],
      ['Billable hours',[92,104,96,122,114,126,108,117],'hrs']
    ];
    desk.innerHTML=`<h3>Preview a widget</h3><p>Choose a metric and chart style, then estimate the time for a batch.</p>
      ${choices('Metric',series.map(row=>row[0]),'metric')}
      <div class="seg" role="group" aria-label="Chart style"><button aria-pressed="true">Bars</button><button aria-pressed="false">Line</button></div>
      ${range('Widgets in batch','batch',1,60,12)}<div id="estimate"></div>`;
    let bars=true;
    const buttons=desk.querySelectorAll('.seg button');
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
      bars=i===0;
      chart();
    });
    function chart(){
      const [title,values,unit]=series[one('#metric').selectedIndex];
      const max=Math.max(...values), last=values.at(-1), delta=last-values.at(-2);
      const coords=values.map((v,i)=>[20+40*i,154-126*v/max]);
      const marks=coords.map(([x,y],i)=>`<g><title>Week ${i+1} · ${values[i]} ${unit}</title>${bars?
        `<rect class="grow" x="${x-12}" y="${y}" width="24" height="${154-y}" rx="4" fill="${i===7?'#89f1d0':'#668aff'}"/>`:
        `<circle cx="${x}" cy="${y}" r="5" fill="#89f1d0" stroke="#15264a" stroke-width="2"/>`}
        <text x="${x}" y="${y-10}">${values[i]}</text><text x="${x}" y="177" fill="#c6d4f0">W${i+1}</text></g>`).join('');
      const path='M'+coords.join(' L');
      screen.innerHTML=tag(title)+`<div class="big">${last} <em>${unit}</em></div><div class="sub">${delta>0?'+':''}${delta} ${unit} vs. last week</div>
        <svg viewBox="0 0 320 185" class="chart" role="img" aria-label="Weekly ${title.toLowerCase()} in ${unit}, weeks 1 through 8: ${values.join(', ')}">
        <path d="M0 28H320 M0 70H320 M0 112H320 M0 154H320" stroke="#435479" stroke-dasharray="3 4"/>
        ${bars?'':`<path d="${path} V154 H20 Z" fill="#668aff" opacity=".25"/><path class="trace" d="${path}" fill="none" stroke="#89f1d0" stroke-width="3" pathLength="1"/>`}
        ${marks}</svg>`;
    }
    function estimate(){
      const n=readRange('batch');
      one('#estimate').innerHTML=report(`<strong>${n/4} ${n===4?'hour':'hours'} saved in this example</strong><br>${n/2} hrs → ${n/4} hrs for the batch. Based on a drop from 30 to 15 minutes per widget (50%).`);
    }
    one('#metric').onchange=chart;
    one('#batch').oninput=estimate;
    chart();
    estimate();
  }
};


// The ring shows magnitude up to 100%. The label retains the sign and exact scale.
function dial(screen,title){
  screen.innerHTML=tag(title)+`<div class="dial">
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="110" cy="110" r="95" stroke="#34466a"/>
      <circle class="arc" cx="110" cy="110" r="95" pathLength="100" stroke-linecap="round"/>
      <circle cx="110" cy="110" r="79" stroke="#8092b8" stroke-width="3" stroke-dasharray="1 6.09"/>
    </svg>
    <div><strong id="reading"></strong><div class="sub" id="unit"></div></div>
    </div><div class="statsRow"></div>`;
  return (ratio,reading,unit,metrics)=>{
    const arc=screen.querySelector('.arc');
    arc.style.stroke=ratio>1 || ratio<0?'#ff916e':'#88f3ce';
    arc.style.strokeDasharray=Math.min(100,Math.abs(ratio)*100)+' 100';
    one('#reading').textContent=reading;
    one('#unit').textContent=unit;
    screen.querySelector('.statsRow').innerHTML=metrics;
  };
}
demos.margin={
  cta:'Test an agreement',
  mount(screen,desk){
    const update=dial(screen,'Monthly gross margin');
    desk.innerHTML=`<h3>What would you charge?</h3><p>Adjust the fee and costs to reach a sample gross margin goal of 30%.</p>
      ${range('Monthly fee','fee',4000,24000,10000,250)}
      ${range('Labor','labor',1000,12000,5500,250)}
      ${range('Software & tools','tools',0,4000,2000,100)}
      <div id="result"></div>`;
    function draw(){
      const fee=readRange('fee',dollars), cost=readRange('labor',dollars)+readRange('tools',dollars);
      const profit=fee-cost, target=Math.ceil((cost*10)/7);
      update(profit/fee,(100*profit/fee).toFixed(1)+'%','gross margin',stat('Delivery cost',dollars(cost))+stat('Gross profit',dollars(profit)));
      one('#result').innerHTML=report((fee>=target?'Goal reached. ':`Raise the fee by at least ${dollars(target-fee)}. `)+
        `A 30% margin requires at least ${dollars(target)}/month at this cost.`,fee>=target);
    }
    desk.oninput=draw;
    draw();
  }
};
demos.capacity={
  cta:'Plan a month of work',
  mount(screen,desk){
    const update=dial(screen,'30-day capacity plan');
    desk.innerHTML=`<h3>Can the team cover it?</h3><p>Allow 120 project hours per analyst this month. Change the workload or staffing to see what fits.</p>
      ${range('Analysts','analysts',1,12,5)}
      ${range('Projects','projects',50,350,200,10)}
      ${range('Hours per project','hours',1,6,3.5,0.25)}
      <div id="result"></div>`;
    function draw(){
      const people=readRange('analysts'), n=readRange('projects'), hours=readRange('hours');
      const capacity=people*120,demand=n*hours, gap=capacity-demand, extra=Math.ceil(-gap/120);
      update(demand/capacity,+(100*demand/capacity).toFixed(1)+'%','of capacity',stat('Hours needed',demand)+stat('Hours available',capacity));
      one('#result').innerHTML=report(gap<0?
        `<strong>${-gap} hours short.</strong> Add ${extra} analyst${extra===1?'':'s'} or move ${Math.ceil(-gap/hours)} projects to next month.`:
        gap===0?'Fully booked. No hours left for unexpected work.':
        `<strong>${gap} hours available.</strong> Room for ${Math.floor(gap/hours)} more projects at this pace.`,gap>=0);
    }
    desk.oninput=draw;
    draw();
  }
};

demos.scope={
  cta:'Draft a project brief',
  mount(screen,desk){
    const briefs=[
      ['First response time','How fast are we getting back to people?',
        'Clock',['Business hours','All hours'],'Stop at',['First human reply','First reply of any kind'],
        'Reuse the ticket dataset. Chart median time from creation to the selected reply by week.',
        'Recalculate five tickets by hand, including one opened on a weekend and one with an automated reply.'],
      ['Agreement margins','Which agreements are losing money?',
        'Costs',['Labor and software','Labor only'],'Billing period',['Previous month','Previous quarter'],
        'Group revenue and costs by agreement. Flag negative gross profit and show the margin percentage.',
        'Reconcile one agreement with its invoice and selected costs. Show missing revenue separately.'],
      ['Ticket backlog','How much work is still in our queue?',
        'Waiting on client',['Exclude','Include'],'Cutoff',['End of each day','End of each week'],
        'Use ticket history to count unresolved requests at each cutoff. Break down the backlog by team.',
        'Compare one snapshot to the queue. Check a waiting ticket and a ticket reopened after the cutoff.']
    ];
    desk.innerHTML=`<h3>Set the reporting rules</h3>${choices('Client request',briefs.map(b=>b[0]),'brief')}
      <div id="rules"></div>${action('Download brief (.txt)','save')}`;
    let text;
    function build(){
      const [title,request,a,optsA,b,optsB,plan,test]=briefs[one('#brief').selectedIndex];
      one('#rules').innerHTML=choices(a,optsA,'ruleA')+choices(b,optsB,'ruleB');
      function draft(){
        const rules=`${a} · ${optsA[one('#ruleA').selectedIndex]}\n${b} · ${optsB[one('#ruleB').selectedIndex]}`;
        screen.innerHTML=tag('Scope preview')+`<h3>“${request}”</h3><div class="rules reveal" aria-live="polite">${rules}</div>
          <p>${plan}</p>${tag('Acceptance test')}<p>${test}</p>`;
        text=[title,request,rules,plan,'Acceptance test\n'+test,'Sample brief · Jet Engay portfolio'].join('\n\n');
      }
      one('#rules').onchange=draft;
      draft();
    }
    one('#brief').onchange=build;
    one('#save').onclick=()=>{
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
      link.download='sample-brief.txt';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),1000);
    };
    build();
  }
};

demos.tickets={
  cta:'Triage the queue',
  mount(screen,desk){
    const statuses=['New','On track','Off track','At risk','On hold'];
    const queue=[
      ['Dashboard refresh','A source connection is due to expire tomorrow. The report is still on schedule today.',3,'Assign someone to renew the connection before it delays the report.'],
      ['Reporting rollout','The first delivery date passed yesterday. The client is still waiting for the report.',2,'Agree on a recovery plan and a new delivery date.'],
      ['Data migration','The client asked us to pause until their billing review is complete.',4,'Record the reason for the pause and set a review date.'],
      ['Weekly summary','The analyst validated the numbers. Friday’s handoff is still scheduled.',1,'Keep the handoff and check progress at the next milestone.'],
      ['New integration','A request arrived this morning. Nobody has reviewed or claimed it yet.',0,'Confirm ownership and review the brief.']
    ];
    let index=0, score=0;
    function draw(){
      screen.innerHTML=tag('Project health')+`<h3>${index} of ${queue.length} reviewed</h3><div class="track"><div style="width:${index*20}%"></div></div>`+
        queue.map(([title,,code],i)=>`<div class="queueRow ${i===index?'current':''}">${title}<span class="status ${i<index?'s'+code:''}">${i<index?statuses[code]:i===index?'In review':'—'}</span></div>`).join('');
      if(index===queue.length){
        desk.innerHTML=`<h3>Queue reviewed</h3><p>You matched ${score} of 5 statuses on your first try.</p>${report('Start with the missed rollout, then renew the connection before the refresh is delayed.')}${action('Try again')}`;
        one('#next').onclick=()=>{index=score=0;draw();desk.querySelector('button').focus()};
        return;
      }
      const [title,info,code,why]=queue[index];
      desk.innerHTML=`<h3>${title}</h3><p>${info}</p><div class="field">How would you flag it?</div>
        <div class="picks">${statuses.map(s=>`<button>${s}</button>`).join('')}</div><div id="answer"></div>`;
      const picks=desk.querySelectorAll('.picks button');
      picks.forEach((btn,i)=>btn.onclick=()=>{
        score+=Number(i===code);
        picks.forEach((b,j)=>{b.disabled=true;if(j===code)b.className='correct'});
        one('#answer').innerHTML=report(`<strong>${i===code?'Correct':statuses[code]}.</strong> ${why}`,i===code)+action(index===4?'See results':'Next project');
        one('#next').focus();
        one('#next').onclick=()=>{index++;draw();(desk.querySelector('button')).focus()};
      });
    }
    draw();
  }
};

demos.migration={
  cta:'Find the mismatch',
  mount(screen,desk){
    const source=[42,56,49,62];
    screen.innerHTML=tag('Resolved tickets  /  April')+`<div class="big" id="diff"></div>
      <div class="sub">Difference across four weeks</div>
      <div class="legend"><span>BrightGauge</span><span>MSPbots</span></div>`+
      source.map((n,i)=>`<div class="pair"><span>W${i+1}</span><div><div style="width:${n/80*100}%">${n}</div><div class="target"></div></div></div>`).join('');
    desk.innerHTML=`<h3>Reconcile two dashboards</h3><p>The source counts resolved support tickets in local time, excluding tests. Adjust the destination until every week matches.</p>
      ${choices('Ticket date',['Created','Resolved'],'date')}
      ${choices('Time zone',['UTC','Local time'],'zone')}
      ${choices('Ticket filter',['All support tickets','Exclude test tickets'],'filter')}<div id="check"></div>`;
    function compare(){
      // Sample differences by week. A time zone shift can leave the monthly total unchanged.
      const offsets=[[6,-3,5,4],[2,-2,1,-1],[3,4,2,5]];
      const active=[...desk.querySelectorAll('select')].map(s=>!s.selectedIndex);
      let sum=0, matches=0;
      screen.querySelectorAll('.target').forEach((bar,i)=>{
        const delta=offsets.reduce((n,row,j)=>n+(active[j]?row[i]:0),0);
        const count=source[i]+delta;
        bar.style.width=count/80*100+'%';
        bar.textContent=count;
        matches+=Number(!delta);
        sum+=delta;
      });
      one('#diff').textContent=(sum>0?'+':'')+sum+' tickets';
      one('#check').innerHTML=report(`<strong>${matches}/4 weeks match.</strong> ${matches===4?'Ready for review. All four totals agree.':sum===0?'The total balances, but tickets moved between weeks. Check the time zone.':'Compare the date, time zone and test ticket rules.'}`,matches===4);
    }
    desk.onchange=compare;
    compare();
  }
};

demos.triage={
  mount(screen,desk){
    const samples=[
      ['Shared mailbox','Hi, could you give me access to the finance inbox? I start covering it on Monday.','give me access','A permissions request, not a mail outage.','Microsoft 365 support covers mailbox permissions.',[0,0,0,0,0]],
      ['Office offline','Nobody in the office can get online. A technician is already investigating. Any update?','Nobody in the office can get online','An office-wide incident. A technician has started work.','Managed network services covers the office connection.',[1,1,1,1,1]],
      ['Missing details','I need access to a shared inbox. I’ll send the mailbox name tomorrow.','send the mailbox name tomorrow','The access request is waiting on information from the client.','Microsoft 365 support covers shared inboxes.',[0,0,0,2,0]]
    ];
    const fields=[['Board','Service desk','Network operations'],['Ticket type','Service request','Incident'],['Subtype','Mailbox access','Internet outage'],['Status','New','In progress','Waiting on client'],['Agreement','Microsoft 365 support','Managed network services']];
    function show(i,stage=0){
      const [subject,email,phrase,reason,coverage,values]=samples[i];
      screen.innerHTML=tag('Incoming email · Sample 0'+(i+1))+'<h3>'+subject+'</h3><p>“'+(stage?email.replace(phrase,'<mark>'+phrase+'</mark>'):email)+'”</p>'+
        (stage?'<div class="note reveal"><b>What the agent picked up</b><br>'+reason+'</div><p>'+coverage+'</p>':'<div class="note">The client wrote an email. Which board should get the ticket, and what does the agreement cover?</div>');
      desk.innerHTML=choices('Choose a sample email',samples.map(s=>s[0]),'sample')+'<div id="triageOutput"></div>';
      one('#sample').selectedIndex=i;
      one('#sample').onchange=e=>show(e.target.selectedIndex);
      const out=one('#triageOutput');
      if(!stage){
        out.innerHTML='<h3>From email to ticket</h3><p>Run a simulated classification to see which words inform the agent’s choices across five fields.</p>'+action('Analyze email');
        one('#next').onclick=()=>show(i,1);
      }else if(stage===1){
        out.innerHTML='<div class="reveal">'+fields.map(([label,...opts],j)=>choices(label,opts,'field'+j)).join('')+'</div><div id="feedback"></div>'+action('Review & route');
        const controls=values.map((value,j)=>{
          const el=one('#field'+j);
          el.selectedIndex=value;
          el.onchange=()=>one('#feedback').replaceChildren();
          return el;
        });
        one('#next').onclick=()=>{
          const errors=controls.flatMap((el,j)=>el.selectedIndex===values[j]?[]:[fields[j][0]]);
          if(errors.length)one('#feedback').innerHTML=report('Check the sample email and coverage again. Review '+errors.join(', ')+'.',false);
          else show(i,2);
        };
      }else{
        out.innerHTML='<h3>Sample ticket routed</h3>'+report('Sent to '+fields[0][values[0]+1]+' in this simulation.')+fields.slice(1).map(([label,...opts],j)=>'<p><b>'+label+'</b><br>'+opts[values[j+1]]+'</p>').join('')+action('Next email');
        one('#next').onclick=()=>show((i+1)%samples.length);
      }
      out.tabIndex=-1;
      if(stage)out.focus({preventScroll:true});
    }
    show(0);
  }
};
