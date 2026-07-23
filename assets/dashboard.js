(() => {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.mobile-overlay');
  const toggle = document.querySelector('.menu-toggle');
  const content = document.querySelector('.content');
  const role = document.body.dataset.dashboard;
  const bell = document.querySelector('.bell');

  bell.classList.add('header-control');
  bell.setAttribute('aria-expanded', 'false');
  bell.setAttribute('aria-label', 'Open notifications');
  const profileButton = document.createElement('button');
  profileButton.className = 'profile-button header-control';
  profileButton.type = 'button';
  profileButton.setAttribute('aria-label', 'Open profile menu');
  profileButton.setAttribute('aria-expanded', 'false');
  profileButton.textContent = role === 'admin' ? 'AD' : 'VM';
  bell.after(profileButton);

  const notifications = document.createElement('div');
  notifications.className = 'header-popover notifications';
  notifications.innerHTML = `<div class="popover-head"><strong>Notifications</strong><span>3 new updates</span></div><div class="popover-list">
    <a class="popover-item" href="404.html"><i></i><div><b>${role === 'admin' ? '8 approvals need attention' : 'Expense report approved'}</b><span>${role === 'admin' ? 'Review overdue workflow items' : '#EX-1048 was approved 12 minutes ago'}</span></div></a>
    <a class="popover-item" href="404.html"><i></i><div><b>${role === 'admin' ? 'Inventory sync complete' : 'New task assigned'}</b><span>${role === 'admin' ? 'All warehouse records are current' : 'Priya assigned a purchase request'}</span></div></a>
    <a class="popover-item" href="404.html"><i></i><div><b>Monthly report is ready</b><span>View the latest operations summary</span></div></a>
  </div>`;
  const profileMenu = document.createElement('div');
  profileMenu.className = 'header-popover profile-menu';
  profileMenu.innerHTML = `<div class="popover-head"><strong>${role === 'admin' ? 'System Admin' : 'Vishwa M.'}</strong><span>${role === 'admin' ? 'Full administrator access' : 'Operations user'}</span></div><div class="popover-list">
    <a href="#${role === 'admin' ? 'configuration' : 'settings'}" data-header-section="${role === 'admin' ? 'configuration' : 'settings'}">Profile settings</a>
    <a href="404.html">Help &amp; support</a><a href="login.html">Log out</a>
  </div>`;
  document.querySelector('.topbar').append(notifications, profileMenu);

  const setMenu = open => {
    sidebar.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  const closePopovers = () => {
    notifications.classList.remove('open');
    profileMenu.classList.remove('open');
    bell.setAttribute('aria-expanded', 'false');
    profileButton.setAttribute('aria-expanded', 'false');
  };
  const togglePopover = (popover, button) => {
    const opening = !popover.classList.contains('open');
    closePopovers();
    popover.classList.toggle('open', opening);
    button.setAttribute('aria-expanded', String(opening));
  };
  toggle.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
  overlay.addEventListener('click', () => setMenu(false));
  bell.addEventListener('click', event => { event.stopPropagation(); togglePopover(notifications, bell); });
  profileButton.addEventListener('click', event => { event.stopPropagation(); togglePopover(profileMenu, profileButton); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { setMenu(false); closePopovers(); }
  });

  const header = (title, description, action = '') =>
    `<section class="welcome"><div><h1>${title}</h1><p>${description}</p></div>${action ? `<button class="primary">${action}</button>` : ''}</section>`;
  const cards = items => `<section class="section-grid">${items.map(item =>
    `<article class="detail-card"><span>${item[0]}</span><b>${item[1]}</b><span>${item[2]}</span>${item[3] ? `<div class="progress"><i style="--w:${item[3]}"></i></div>` : ''}</article>`).join('')}</section>`;
  const rows = items => `<div class="list">${items.map(item =>
    `<div class="list-row"><span><strong>${item[0]}</strong><small>${item[1]}</small></span><span>${item[2]}</span></div>`).join('')}</div>`;
  const table = (heads, data) => `<div class="table-wrap"><table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${data.map(row =>
    `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const panel = (title, body, link = '') => `<article class="panel"><div class="panel-head"><h2>${title}</h2>${link ? `<a class="link" href="#">${link}</a>` : ''}</div>${body}</article>`;

  const userViews = {
    tasks: header('My tasks', 'Plan, prioritize, and complete work assigned to you.', '+ Add task') +
      cards([['Due today','5','2 high priority','68%'],['Completed this week','18','Up 12% from last week','82%'],['Overdue','2','Requires attention','24%']]) +
      panel('Task queue', table(['Task','Project','Due','Priority','Status'],[
        ['Confirm Q3 inventory count','Warehouse audit','Today','High','<span class="status pending">In progress</span>'],
        ['Review vendor quotation','Procurement','Today','Medium','<span class="status">Ready</span>'],
        ['Submit travel receipts','Finance','Tomorrow','Low','<span class="status pending">Pending</span>'],
        ['Update sales forecast','Planning','26 Jul','High','<span class="status alert">At risk</span>']
      ]), 'Filter tasks'),
    inventory: header('Inventory', 'Track assigned warehouses, stock levels, and replenishment alerts.', '+ Stock request') +
      cards([['Items monitored','2,418','Across 3 locations','78%'],['Low stock','7','4 need ordering','32%'],['Stock value','₹28.6L','Updated 8 minutes ago','64%']]) +
      `<section class="two-col">${panel('Stock alerts', rows([
        ['Industrial bearings','12 remaining · Reorder at 20','<span class="status alert">Critical</span>'],
        ['Packing cartons','86 remaining · Reorder at 100','<span class="status pending">Low</span>'],
        ['Safety gloves','140 remaining · Reorder at 160','<span class="status pending">Low</span>']
      ]),'View inventory')}${panel('Locations',rows([
        ['Warehouse A','1,204 SKUs · 94% accuracy','Healthy'],
        ['Warehouse B','876 SKUs · 91% accuracy','Count due'],
        ['Retail store','338 SKUs · 97% accuracy','Healthy']
      ]))}</section>`,
    expenses: header('Expenses', 'Submit claims and follow every approval through finance.', '+ New expense') +
      cards([['This month','₹84,200','₹35,800 budget remaining','70%'],['Awaiting approval','₹18,450','2 submitted claims','38%'],['Reimbursed','₹46,070','Paid this month','86%']]) +
      panel('Expense claims', table(['Claim','Purpose','Date','Amount','Status'],[
        ['#EX-1052','Office equipment','22 Jul','₹18,450','<span class="status pending">Pending</span>'],
        ['#EX-1048','Client travel','20 Jul','₹9,680','<span class="status">Approved</span>'],
        ['#EX-1039','Team lunch','12 Jul','₹6,240','<span class="status">Paid</span>'],
        ['#EX-1026','Software renewal','4 Jul','₹11,700','<span class="status alert">More info</span>']
      ]),'Download statement'),
    team: header('My team', 'See availability, responsibilities, and current workload.', 'Message team') +
      cards([['Team members','12','10 available today'],['Open team tasks','36','81% on schedule','81%'],['On leave','2','Returning next week']]) +
      `<section class="two-col">${panel('People',rows([
        ['Priya Sharma','Finance Manager · Available','8 active tasks'],
        ['Arjun Patel','Inventory Lead · Available','6 active tasks'],
        ['Meera Singh','Sales Operations · In meeting','4 active tasks'],
        ['Karan Shah','Procurement · On leave','Returns Monday']
      ]),'Open directory')}${panel('Upcoming',rows([
        ['Daily operations sync','Today · 3:00 PM','12 attendees'],
        ['Warehouse review','Tomorrow · 10:30 AM','6 attendees'],
        ['Month-end planning','29 Jul · 2:00 PM','8 attendees']
      ]))}</section>`,
    settings: header('Settings', 'Manage your profile, notifications, and dashboard preferences.', 'Save changes') +
      `<section class="two-col">${panel('Notifications',
        `<div class="setting"><span><strong>Approval updates</strong><small>Email and in-app alerts</small></span><button class="switch on" aria-label="Toggle approval updates"></button></div>
         <div class="setting"><span><strong>Task reminders</strong><small>Notify one day before due date</small></span><button class="switch on" aria-label="Toggle task reminders"></button></div>
         <div class="setting"><span><strong>Weekly summary</strong><small>Sent every Monday morning</small></span><button class="switch" aria-label="Toggle weekly summary"></button></div>`)}
        ${panel('Workspace preferences',rows([
          ['Language','Display language','English (India)'],
          ['Timezone','Dates and schedules','Asia/Kolkata'],
          ['Currency','Financial values','INR (₹)'],
          ['Theme','Dashboard appearance','Dark']
        ]))}</section>`
  };

  const adminViews = {
    users: header('Users & roles', 'Control workspace access, permissions, and invitations.', '+ Invite user') +
      cards([['Total users','1,284','1,197 active','93%'],['Administrators','14','Full-access accounts','18%'],['Pending invites','23','7 expire this week','42%']]) +
      panel('User directory',table(['User','Department','Role','Last active','Status'],[
        ['Priya Sharma','Finance','Finance Manager','2 min ago','<span class="status">Active</span>'],
        ['Arjun Patel','Operations','Inventory Lead','18 min ago','<span class="status">Active</span>'],
        ['Meera Singh','Sales','Sales User','Yesterday','<span class="status pending">Invited</span>'],
        ['Rohan Kumar','IT','Contractor','5 days ago','<span class="status alert">Review</span>']
      ]),'Manage roles'),
    approvals: header('Approvals', 'Review financial, purchasing, access, and leave requests.', 'Approval rules') +
      cards([['Waiting','28','Across 5 workflows','58%'],['Overdue','8','Past configured SLA','28%'],['Approved today','41','₹6.8L total value','76%']]) +
      panel('Pending approval queue',table(['Request','Requested by','Type','Value','Age','Action'],[
        ['#PR-2091','Vishwa M.','Purchase','₹18,450','4 hours','<span class="status pending">Review</span>'],
        ['#AC-0184','Neha Rao','System access','—','7 hours','<span class="status pending">Review</span>'],
        ['#PO-8821','Arjun Patel','Purchase order','₹2,74,000','2 days','<span class="status alert">Overdue</span>'],
        ['#LV-0291','Rahul Jain','Leave','—','3 days','<span class="status alert">Overdue</span>']
      ]),'Open workflow'),
    modules: header('Modules', 'Monitor usage, synchronization, and health across ERP services.', 'Configure modules') +
      cards([['Active modules','8 of 9','All core services online','89%'],['Daily records','42.6M','Synced across modules','92%'],['Failed jobs','3','Automatic retry scheduled','12%']]) +
      `<section class="two-col">${panel('Module health',rows([
        ['Finance & accounting','Last sync 1 min ago','<span class="status">Operational</span>'],
        ['Inventory','Last sync 4 min ago','<span class="status">Operational</span>'],
        ['People & HR','Last sync 2 min ago','<span class="status">Operational</span>'],
        ['Sales & CRM','3 delayed jobs','<span class="status pending">Degraded</span>']
      ]))}${panel('Data usage',rows([
        ['API requests','8.4M this month','68% quota'],
        ['File storage','684 GB of 1 TB','68% used'],
        ['Automations','164 active workflows','12 paused']
      ]))}</section>`,
    reports: header('Reports', 'Analyze financial, workforce, sales, and operational performance.', '+ Build report') +
      cards([['Scheduled reports','18','Next run at 6:00 PM'],['Exports this month','246','PDF, CSV, and XLSX','62%'],['Shared dashboards','12','Viewed by 94 users','74%']]) +
      `<section class="two-col">${panel('Popular reports',rows([
        ['Monthly P&L statement','Finance · Updated today','Open'],
        ['Inventory ageing','Operations · Updated hourly','Open'],
        ['Sales performance','Sales · Updated 12 min ago','Open'],
        ['Workforce utilization','HR · Updated daily','Open']
      ]),'Browse library')}${panel('Scheduled delivery',rows([
        ['Executive summary','Every Monday · 8:00 AM','12 recipients'],
        ['Month-end finance pack','Last day · 6:00 PM','8 recipients'],
        ['Inventory exceptions','Daily · 5:30 PM','6 recipients']
      ]))}</section>`,
    configuration: header('Configuration', 'Set organization policies, workflows, and system defaults.', 'Save changes') +
      `<section class="two-col">${panel('Workflow controls',
        `<div class="setting"><span><strong>Two-step purchase approval</strong><small>Required above ₹1,00,000</small></span><button class="switch on"></button></div>
         <div class="setting"><span><strong>Automatic expense matching</strong><small>Match receipts with card activity</small></span><button class="switch on"></button></div>
         <div class="setting"><span><strong>External user access</strong><small>Allow approved contractors</small></span><button class="switch"></button></div>`)}
        ${panel('Organization defaults',rows([
          ['Financial year','Reporting calendar','April – March'],
          ['Base currency','Accounting and consolidation','INR (₹)'],
          ['Session timeout','Security policy','30 minutes'],
          ['Data retention','Audit and records','7 years']
        ]))}</section>`,
    audit: header('Audit log', 'Trace sensitive actions, access changes, and system events.', 'Export audit log') +
      cards([['Events today','18,426','Across all modules'],['Security events','7','All reviewed','100%'],['Retention','7 years','Policy compliant','100%']]) +
      panel('Latest events',table(['Time','Actor','Event','Resource','Source'],[
        ['10:42:18','System Admin','Role updated','Meera Singh','Web · 10.0.4.18'],
        ['10:36:02','Priya Sharma','Payment approved','#PAY-4408','Web · 10.0.8.22'],
        ['10:31:47','System','Inventory sync completed','Warehouse A','Integration API'],
        ['10:18:11','Arjun Patel','Export downloaded','Inventory ageing','Web · 10.0.4.31'],
        ['09:54:26','Unknown','Failed login attempt','admin@stackly','Web · blocked']
      ]),'Filter events')
  };

  // Preserve the original premium overview as the first view.
  const overview = document.createElement('section');
  overview.className = 'view active';
  overview.dataset.view = 'overview';
  while (content.firstChild) overview.appendChild(content.firstChild);
  content.appendChild(overview);

  const views = role === 'admin' ? adminViews : userViews;
  Object.entries(views).forEach(([name, html]) => {
    const view = document.createElement('section');
    view.className = 'view';
    view.dataset.view = name;
    view.innerHTML = html;
    content.appendChild(view);
  });

  // Placeholder links must always lead somewhere instead of silently jumping
  // to the top of the dashboard.
  document.querySelectorAll('a[href="#"]:not([data-section])').forEach(link => {
    link.href = '404.html';
  });

  const showSection = (name, updateHash = true) => {
    const target = content.querySelector(`[data-view="${name}"]`) || overview;
    content.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view === target));
    document.querySelectorAll('[data-section]').forEach(link => link.classList.toggle('active', link.dataset.section === target.dataset.view));
    if (updateHash) history.pushState({ section: target.dataset.view }, '', `#${target.dataset.view}`);
    const title = document.querySelector(`[data-section="${target.dataset.view}"]`)?.textContent.trim() || 'Overview';
    document.title = `${title} — Stackly ${role === 'admin' ? 'Admin' : 'User'}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenu(false);
  };

  document.querySelectorAll('[data-section]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    showSection(link.dataset.section);
  }));
  document.querySelectorAll('[data-header-section]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    showSection(link.dataset.headerSection);
    closePopovers();
  }));
  content.addEventListener('click', event => {
    const switchButton = event.target.closest('.switch');
    if (switchButton) {
      switchButton.classList.toggle('on');
      switchButton.setAttribute('aria-pressed', String(switchButton.classList.contains('on')));
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.header-popover')) closePopovers();
    const button = event.target.closest('button');
    if (!button || button.classList.contains('menu-toggle') || button.classList.contains('switch') || button.classList.contains('header-control')) return;
    location.href = '404.html';
  });
  window.addEventListener('popstate', () => showSection(location.hash.slice(1) || 'overview', false));
  showSection(location.hash.slice(1) || 'overview', false);
})();
