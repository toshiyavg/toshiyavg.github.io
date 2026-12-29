// Each sequence describes the systems and reviews in one real project.
// The separate "Try it" views use fictional tickets and local data.
const workflows={
  delivery:[
    ['ticket','HaloPSA','Read the request','What does the client need?','Claude reads the ticket and identifies the report, the measures and any open questions. The kit starts with read-only access.'],
    ['plan','Claude','Draft a plan','Check feasibility before assigning work','Claude checks what the data supports, proposes a scope and drafts the tasks. An analyst reviews them before they go into HaloPSA.'],
    ['build','MSPbots','Build the report','Check the saved result','The analyst reviews the proposed changes to datasets, widgets and dashboards. After approval, the kit applies each change and reads back what MSPbots saved.'],
    ['check','QA','Test the numbers','Repeat the checks after a fix','The kit checks names, fields, filters, rounding and drill-throughs. If a bar counts nine tickets but opens eleven, the analyst can inspect the filters. Once corrected, the report goes through QA again.'],
    ['proof','Chrome','Capture evidence','Document the build','After QA, the kit captures five standard views of the widget in Chrome. The analyst can review the screenshots alongside the report.'],
    ['send','HaloPSA','Review and close','Leave a record on the ticket','Claude drafts a closing note with the screenshots. The analyst reviews it and approves posting the note and closing the task.']
  ],
  onboarding:[
    ['ticket','ConnectWise','Read the ticket','Start with the original request','The agent checks the onboarding ticket for the job title and access details needed to prepare a Microsoft 365 account plan.'],
    ['send','Claude','Find the gaps','Ask once for missing details','If information is missing, the agent groups the questions into one draft. A technician approves the message. Complete requests go straight to the setup plan.'],
    ['reply','ConnectWise','Match the reply','Continue on the same ticket','When the requester replies, the agent resumes the original ticket. It uses the new information alongside the details already supplied.'],
    ['plan','Technician','Review the plan','Check access before setup','The agent proposes the account details and group memberships. A technician compares the proposal with the request and approves the plan.'],
    ['build','Microsoft 365','Check setup','Verify the account details','The account details and group memberships must match the approved plan. We tested this step in a dry run before launch. The public demo also simulates the changes.'],
    ['check','Technician','Review the reply','Confirm the outcome','The agent drafts a confirmation for the requester. The technician reviews the result and approves the client message, just as for the earlier follow-up.']
  ]
};

const flowIcons={
  ticket:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Z M9 6v2m0 3v2m0 3v2',
  plan:'M5 4h14v17H5Z M9 2h6v4H9Z M8 11h8M8 15h5',
  build:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 17h7m-3.5-3.5v7',
  check:'M20 12a8 8 0 1 1-8-8m-3 7 4 4 8-10',
  proof:'M3 7h5l2-3h4l2 3h5v13H3Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  send:'M3 10 21 3l-7 18-3-8Z M11 13 21 3',
  reply:'M10 5 3 12l7 7v-5q8 0 11 5-1-10-11-10Z'
};

function mountArchitecture(panel,steps){
  panel.innerHTML=`<div class="blueprint">
    <div class="flowIntro">Select a step to see how it works.</div>
    <ol class="diagram">${steps.map(([icon,system,label],i)=>`
      <li><button aria-pressed="false" aria-controls="flowDetail">
        <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${flowIcons[icon]}"/></svg>0${i+1} · ${system}</span>
        <strong>${label}</strong>
      </button></li>`).join('')}</ol></div>
    <div id="flowDetail" aria-live="polite" aria-atomic="true"></div>`;
  const nodes=panel.querySelectorAll('.diagram button');
  function inspect(index){
    nodes.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===index)));
    const [,,,title,description]=steps[index];
    panel.querySelector('#flowDetail').innerHTML=`<div class="reveal"><h3>${title}</h3><p>${description}</p></div>`;
  }
  nodes.forEach((node,i)=>node.onclick=()=>inspect(i));
  inspect(0);
}

workflows.triage=[
  ['ticket','Intake','Read the email','Start with the request','The sample email describes a problem in the client’s own words. The demo uses the subject and message to illustrate how an agent classifies a ticket.'],
  ['plan','Context','Identify intent','Separate a request from an incident','“Give me access” suggests a permission change. “Nobody can get online” points to an interruption in service.'],
  ['build','Categories','Set type and subtype','Choose a specific category','The type describes the kind of work. The subtype narrows it down to mailbox access or an internet outage in these examples.'],
  ['reply','Ownership','Choose board and status','Decide who acts next','The board identifies the team. The status reflects whether the work is new, underway or waiting for a client reply.'],
  ['check','Coverage','Match agreement','Check the scope of support','The sample agreements cover different services. Network support covers an office outage, while Microsoft 365 support covers a mailbox request.'],
  ['send','Routing','Review the ticket','Inspect the suggested fields','In the simulation, you can edit each field and check the combination against the sample rules before routing. No live tickets are changed.']
];
