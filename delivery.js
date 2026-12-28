// Local walkthrough of a fictional reporting request.
demos.delivery={
  mount(screen,desk){
    const phases=['Ask','Plan','Build','QA','Shots','Note'];
    const rows=[['Rae',9,2,3],['Sam',6,1,2],['Lee',4,1,1]];
    const total=rows.reduce((sum,row)=>sum+row[1],0);
    const views=['Widget','Fields','Filters','Drill-through','Dashboard'];
    let step=0,filter=0,view=0;
    function chart(){
      const details=rows.map(([,open,closed,future])=>open+(filter===0?closed:filter===1?future:0));
      const count=details.reduce((a,b)=>a+b,0);
      const element=step===3?'button':'div';
      const bars=rows.map(([name,n],i)=>`<${element} class="kitBar" ${step===3?'aria-pressed="false"':''}><span>${name}</span><span><b style="width:${n*10}%">${n}</b></span><span>${details[i]} rows</span></${element}>`).join('');
      return `<div class="kitWidget"><div>Overdue by technician</div>
        <div class="kitCaption"><span>Chart</span><span>Drill-through</span></div>${bars}
        <div class="kitSum">${total} tickets <span class="${count===total?'match':''}">${count} detail rows</span></div>${step===3?'<div id="breakdown" aria-live="polite">Select a bar to inspect its tickets.</div>':''}</div>`;
    }
    function preview(){
      const shots=[chart(),
        '<div class="kitWidget">Fields<p>Group by technician<br>Count distinct ticket IDs<br>Sort by ticket count, highest first</p></div>',
        '<div class="kitWidget">Filters<p>Due date before today<br>Status is open<br>Same rules for chart and detail rows</p></div>',
        '<div class="kitWidget">Drill-through<p>Rae · 9 open, overdue tickets<br>Sam · 6 open, overdue tickets<br>Lee · 4 open, overdue tickets</p></div>',
        '<div class="kitWidget">Service dashboard<div class="statsRow">'+stat('Overdue',total)+stat('Technicians',rows.length)+'</div><p>Rae has the largest backlog with 9 tickets.</p></div>'];
      return `<div class="reveal">${tag('Preview '+(view+1)+' / 5 · '+views[view])}${shots[view]}</div>`;
    }
    function draw(focus=false){
      const closed=step===6;
      screen.innerHTML=tag('Ticket #208 · '+(closed?'Closed':'Stage '+(step+1)+' of 6'))+
        `<ol class="kitSteps">${phases.map((s,i)=>`<li ${step===i?'aria-current="step"':''} class="${step>i?'passed':''}"><span>${step>i?'✓':i+1}</span>${s}</li>`).join('')}</ol>`+
        (step<2?`<div class="kitWidget">Service desk request<p>“Can we see overdue tickets by technician? I want to click a bar and see exactly which tickets need follow-up.”</p></div>`:
          step===4?'<div id="proof">'+preview()+'</div>':chart());
      const stages=[
        ['Read the request','Start with the client’s question. The kit checks the ticket and the available fields before suggesting any changes.',
          '<div class="note">Available fields · Ticket ID, technician, due date and status.</div>','Draft a plan'],
        ['Review the task list','The data supports this request. Approve these tasks before creating them in the sample queue.',
          '<ol class="kitTasks"><li>Count open tickets past their due date.</li><li>Group them by technician.</li><li>Check each bar against its ticket list.</li></ol>','Approve tasks'],
        ['Preview the widget','The draft chart counts open, overdue tickets. The linked detail view uses an existing ticket list.',
          '<div class="note">Build this in the test workspace first. QA will check the saved result before it goes on the dashboard.</div>','Approve test build'],
        ['Find the mismatch','The counts should match for every technician. Inspect the detail filter and choose a correction.',
          choices('Detail rows to include',['Past due · any status','Open · any due date','Open and past due'],'kitFilter')+'<div id="qaStatus"></div>','Approve fix & rerun QA'],
        ['Review the evidence','QA passed for all three technicians. Check the five sample views that document the result.',
          '<div class="picks">'+views.map((s,i)=>`<button aria-pressed="${i===view}">${s}</button>`).join('')+'</div>','Draft closing note'],
        ['Review the closing note','Check the message and five attachments before closing the sample task.',
          `<div class="note">The dashboard shows ${total} open tickets past their due date. Select a technician’s bar to see the matching tickets. I checked all three lists and attached the five views.</div>`,'Approve note & close'],
        ['Ticket closed','The task, widget, correction and final note each needed an analyst’s approval.',
          report(`${total} tickets · ${total} matching rows · 5 views<br>The sample task is now closed.`),'Try again']
      ];
      const [heading,lead,body,button]=stages[step];
      desk.innerHTML=`<h3 tabindex="-1">${heading}</h3><p>${lead}</p>${body}${action(button)}`;
      if(step===3){
        const bars=screen.querySelectorAll('.kitBar');
        bars.forEach((b,i)=>b.onclick=()=>{
          bars.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
          const [name,due,closedCount,later]=rows[i];
          one('#breakdown').textContent=`${name} · ${due} open and overdue · ${filter===0?closedCount+' closed':later+' not yet due'}`;
        });
        one('#kitFilter').selectedIndex=filter;
        one('#qaStatus').innerHTML=report(filter===0?'Four closed tickets appear in the detail view.': 'Six tickets aren’t due yet. Check the due date rule.',false);
      }
      if(step===4){
        const buttons=desk.querySelectorAll('.picks button');
        buttons.forEach((b,i)=>b.onclick=()=>{
          view=i;
          buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
          one('#proof').innerHTML=preview();
        });
      }
      one('#next').onclick=()=>{
        if(step===3){
          filter=one('#kitFilter').selectedIndex;
          if(filter!==2){draw(true);return}
        }
        if(closed){step=0;filter=0;view=0}
        else step++;
        draw(true);
      };
      if(focus){
        desk.querySelector('h3').focus({preventScroll:true});
        one('#next').scrollIntoView({block:'nearest'});
      }
    }
    draw();
  }
};

// Each example is a standalone draft. No requests are dispatched.
function mountMap(map){
  const groups=[
    ['Build in MSPbots',[
      ['KPI card','Show the number of open service tickets on a KPI card.'],
      ['Chart','Plot monthly ticket closures for the past six months.'],
      ['Grid','List overdue tickets by technician and show the oldest first.'],
      ['HTML widget','Draft a custom widget from a dashboard mockup.'],
      ['Slicer','Preview a client filter for the service dashboard.'],
      ['Dataset','Propose a column for days past due.'],
      ['Dashboard','Group the backlog, workload and response time widgets on one dashboard.'],
      ['Paged report','Lay out the monthly figures in a printable report.'],
      ['Alert','Draft a Teams alert for a missed service target.']
    ]],
    ['Manage the queue',[
      ['Closure review','Which tickets have met the conditions for closure?'],
      ['Follow-up','Check whether ticket #208 needs a reminder.'],
      ['Pipeline','Group open tickets by delivery stage.'],
      ['Time entry','Draft a 30-minute QA entry for ticket #208.'],
      ['Tasks','Break ticket #208 into proposed tasks for review.'],
      ['Procedures','Find the approval process for a change in scope.']
    ]],
    ['Write to clients',[
      ['Clarify','Ask whether overdue tickets should include work waiting on the client.'],
      ['Delivery','Draft a handoff email explaining how to open the ticket list.'],
      ['Progress','Summarize what passed QA and what still needs work.'],
      ['Reminder','Write a short reminder about the reporting cutoff.'],
      ['Edit','Rewrite the update in plain language and keep the dates.']
    ]],
    ['Investigate',[
      ['Inspect','Explain the fields and filters behind the backlog chart.'],
      ['Reconcile','Find the first point where the chart and ticket list disagree.'],
      ['Feasibility','Can we calculate response time using these fields?'],
      ['Dependencies','Which widgets would a change to the ticket dataset affect?'],
      ['Recovery','Preview the changes a widget restore would make.']
    ]],
    ['Search connected apps',[
      ['Outlook & Teams','Find the agreed reporting period in the client conversation.'],
      ['SharePoint','Locate the most recent approved scope.'],
      ['ClickUp','Find the issue linked to the dashboard filter.'],
      ['HubSpot','Find the company record for this request.'],
      ['Fathom','Summarize the decisions from the last reporting call.']
    ]],
    ['Files and learning',[
      ['Documents','Turn the QA findings into a one-page handover document.'],
      ['Research','Compare ways to display a growing ticket backlog.'],
      ['Practice','Walk me through a sample request and pause at each approval.'],
      ['Setup','Check which tools are available before starting the task.'],
      ['Team notes','Draft a troubleshooting note about mismatched filters.']
    ]]
  ];
  map.innerHTML=`<h3>What can the kit help with?</h3>
    <p>Choose an area and a task to preview a sample request for Claude. Each task can run on its own.</p>
    <div class="kitMap"><div>${choices('Area',groups.map(g=>g[0]),'area')}<div class="picks"></div></div>
    <div class="kitSample">${tag('Sample request')}<p aria-live="polite"></p>${action('Copy request','copySample')}</div></div>
    <p class="guardrails">The kit starts in read-only mode. Analysts sign in themselves, approve changes and check the saved result. Every fix goes through QA again.</p>`;
  const sample=map.querySelector('.kitSample p'), copy=one('#copySample'), picks=map.querySelector('.picks');
  function loadGroup(){
    const tasks=groups[one('#area').selectedIndex][1];
    picks.innerHTML=tasks.map(([title])=>`<button>${title}</button>`).join('');
    const buttons=picks.querySelectorAll('button');
    function choose(i){
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      sample.textContent=tasks[i][1];
      copy.textContent='Copy request';
    }
    buttons.forEach((b,i)=>b.onclick=()=>choose(i));
    choose(0);
  }
  one('#area').onchange=loadGroup;
  copy.onclick=async()=>{
    const current=sample.textContent;
    try{
      await navigator.clipboard.writeText(current);
      if(current===sample.textContent) copy.textContent='Copied ✓';
    }catch{
      const selection=window.getSelection();
      selection.selectAllChildren(sample);
      copy.textContent='Text selected · Copy manually';
    }
  };
  loadGroup();
}
