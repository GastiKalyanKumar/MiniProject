const MOCK_TEAM = [
  { name: "Kalyan", role: "Project Lead" },
  { name: "John Doe", role: "Frontend Developer" },
  { name: "Sarah Connor", role: "QA Engineer" },
  { name: "Bruce Wayne", role: "Security Architect" },
  { name: "Clark Kent", role: "Product Manager" }
];
const MOCK_PROJECTS = [
  { id: "proj-1", name: "Project Pegasus", clientName: "Starfleet Corp", startDate: "2026-05-10", endDate: "2026-09-30", priority: "High", status: "Development" },
  { id: "proj-2", name: "Cyber Security Audit", clientName: "Wayne Enterprises", startDate: "2026-06-01", endDate: "2026-07-15", priority: "Critical", status: "Testing" },
  { id: "proj-3", name: "Release Tracker App", clientName: "Internal", startDate: "2026-06-15", endDate: "2026-08-30", priority: "Medium", status: "Planning" },
  { id: "proj-4", name: "Database Migration", clientName: "Daily Planet", startDate: "2026-04-01", endDate: "2026-06-10", priority: "Low", status: "Completed" }
];
const MOCK_TASKS = [
  { id: "task-1", projectId: "proj-1", name: "Setup Bootstrap template pages", assignee: "John Doe", priority: "Medium", dueDate: "2026-06-15", status: "Completed" },
  { id: "task-2", projectId: "proj-1", name: "Configure Chart.js widgets", assignee: "John Doe", priority: "High", dueDate: "2026-06-25", status: "In Progress" },
  { id: "task-3", projectId: "proj-2", name: "Perform security penetration testing", assignee: "Bruce Wayne", priority: "Critical", dueDate: "2026-06-20", status: "To Do" },
  { id: "task-4", projectId: "proj-2", name: "Write API test automation scripts", assignee: "Sarah Connor", priority: "Medium", dueDate: "2026-06-18", status: "Review" },
  { id: "task-5", projectId: "proj-3", name: "Draft user onboarding manual", assignee: "Clark Kent", priority: "Low", dueDate: "2026-07-05", status: "To Do" },
  { id: "task-6", projectId: "proj-4", name: "Implement Local Storage storage driver", assignee: "Kalyan", priority: "Critical", dueDate: "2026-06-10", status: "Completed" },
  { id: "task-7", projectId: "proj-1", name: "Verify mobile responsiveness check", assignee: "Sarah Connor", priority: "Medium", dueDate: "2026-06-21", status: "To Do" },
  { id: "task-8", projectId: "proj-1", name: "Resolve layout shifts on Safari", assignee: "John Doe", priority: "Low", dueDate: "2026-06-12", status: "To Do" },
  { id: "task-9", projectId: "proj-2", name: "Configure build pipelines", assignee: "Bruce Wayne", priority: "High", dueDate: "2026-06-14", status: "To Do" },
  { id: "task-10", projectId: "proj-2", name: "Test performance load times", assignee: "Sarah Connor", priority: "High", dueDate: "2026-06-11", status: "To Do" }
];
const MOCK_ISSUES = [
  { id: "issue-1", projectId: "proj-4", title: "Database locked during migration script", severity: "Critical", description: "The DB engine hangs when inserting table relations.", assignedTo: "Bruce Wayne", status: "Open" },
  { id: "issue-2", projectId: "proj-1", title: "Memory leak in main dashboard rendering loop", severity: "High", description: "Chart instances are not destroyed, accumulating Heap memory.", assignedTo: "John Doe", status: "Investigating" },
  { id: "issue-3", projectId: "proj-3", title: "Broken login redirect links on staging site", severity: "Low", description: "Clicking the login page redirects to localhost instead of domain.", assignedTo: "John Doe", status: "Fixed" },
  { id: "issue-4", projectId: "proj-2", title: "SSL Certificate expired on dev cluster", severity: "Critical", description: "HTTPS calls fail with certificate validation errors.", assignedTo: "Bruce Wayne", status: "Open" },
  { id: "issue-5", projectId: "proj-1", title: "Chart canvas dimensions resize crash", severity: "Critical", description: "Visual crash when flipping layout to tablet size.", assignedTo: "John Doe", status: "Open" }
];
const MOCK_RELEASES = [
  { id: "rel-1", version: "1.0", releaseDate: "2026-08-30", features: "Login, Dashboard, Reports", openIssuesCount: 3 }
];
const MOCK_NOTIFICATIONS = [
  { id: "notif-1", type: "Task Assigned", message: "Task 'Configure Chart.js widgets' assigned to John Doe.", timestamp: "2026-06-22T09:00:00Z" },
  { id: "notif-2", type: "Issue Created", message: "New Critical Issue 'SSL Certificate expired on dev cluster' created.", timestamp: "2026-06-22T10:15:00Z" },
  { id: "notif-3", type: "Release Scheduled", message: "Release Version 1.0 scheduled for 30-Aug-2026.", timestamp: "2026-06-22T11:00:00Z" }
];

const DB = {
  init() {
    if (!localStorage.getItem("pcc_initialized")) {
      localStorage.setItem("pcc_team", JSON.stringify(MOCK_TEAM));
      localStorage.setItem("pcc_projects", JSON.stringify(MOCK_PROJECTS));
      localStorage.setItem("pcc_tasks", JSON.stringify(MOCK_TASKS));
      localStorage.setItem("pcc_issues", JSON.stringify(MOCK_ISSUES));
      localStorage.setItem("pcc_releases", JSON.stringify(MOCK_RELEASES));
      localStorage.setItem("pcc_notifications", JSON.stringify(MOCK_NOTIFICATIONS));
      localStorage.setItem("pcc_initialized", "true");
    }
  },
  get(key) {
    this.init();
    try {
      return JSON.parse(localStorage.getItem("pcc_" + key)) || [];
    } catch (e) {
      console.error(`Error parsing LocalStorage key: pcc_${key}`, e);
      return [];
    }
  },
  save(key, data) {
    localStorage.setItem("pcc_" + key, JSON.stringify(data));
  },
  clearAll() {
    localStorage.removeItem("pcc_team");
    localStorage.removeItem("pcc_projects");
    localStorage.removeItem("pcc_tasks");
    localStorage.removeItem("pcc_issues");
    localStorage.removeItem("pcc_releases");
    localStorage.removeItem("pcc_notifications");
    localStorage.removeItem("pcc_initialized");
  },
  addProject(project) {
    const list = this.get("projects");
    project.id = "proj-" + Date.now();
    list.push(project);
    this.save("projects", list);
    this.addNotification("Project Created", `Project '${project.name}' has been created.`);
    return project;
  },
  deleteProject(id) {
    let list = this.get("projects");
    const proj = list.find(p => p.id === id);
    if (!proj) return;
    list = list.filter(p => p.id !== id);
    this.save("projects", list);
    let tasks = this.get("tasks");
    tasks = tasks.filter(t => t.projectId !== id);
    this.save("tasks", tasks);
    let issues = this.get("issues");
    issues = issues.filter(i => i.projectId !== id);
    this.save("issues", issues);
    this.addNotification("Project Deleted", `Project '${proj.name}' and all associated tasks/issues have been removed.`);
  },
  addTask(task) {
    const list = this.get("tasks");
    task.id = "task-" + Date.now();
    list.push(task);
    this.save("tasks", list);
    
    let msg = `Task '${task.name}' created.`;
    if (task.assignee) {
      msg = `Task '${task.name}' assigned to ${task.assignee}.`;
    }
    this.addNotification("Task Assigned", msg);
    return task;
  },
  updateTask(task) {
    const list = this.get("tasks");
    const idx = list.findIndex(t => t.id === task.id);
    if (idx !== -1) {
      const oldTask = list[idx];
      list[idx] = task;
      this.save("tasks", list);
      if (oldTask.status !== task.status) {
        this.addNotification("Task Updated", `Task '${task.name}' status changed to '${task.status}'.`);
      } else if (oldTask.assignee !== task.assignee) {
        this.addNotification("Task Assigned", `Task '${task.name}' re-assigned to ${task.assignee}.`);
      }
    }
  },
  deleteTask(id) {
    let list = this.get("tasks");
    const task = list.find(t => t.id === id);
    if (!task) return;
    list = list.filter(t => t.id !== id);
    this.save("tasks", list);
  },
  addIssue(issue) {
    const list = this.get("issues");
    issue.id = "issue-" + Date.now();
    list.push(issue);
    this.save("issues", list);
    this.addNotification("Issue Created", `New ${issue.severity} Issue '${issue.title}' created.`);
    return issue;
  },
  updateIssue(issue) {
    const list = this.get("issues");
    const idx = list.findIndex(i => i.id === issue.id);
    if (idx !== -1) {
      list[idx] = issue;
      this.save("issues", list);
      this.addNotification("Issue Updated", `Issue '${issue.title}' status updated to '${issue.status}'.`);
    }
  },
  deleteIssue(id) {
    let list = this.get("issues");
    list = list.filter(i => i.id !== id);
    this.save("issues", list);
  },
  addRelease(rel) {
    const list = this.get("releases");
    rel.id = "rel-" + Date.now();
    list.push(rel);
    this.save("releases", list);
    this.addNotification("Release Scheduled", `Release Version ${rel.version} scheduled for ${rel.releaseDate}.`);
    return rel;
  },
  deleteRelease(id) {
    let list = this.get("releases");
    list = list.filter(r => r.id !== id);
    this.save("releases", list);
  },
  addNotification(type, message) {
    const notifs = this.get("notifications");
    const newNotif = {
      id: "notif-" + Date.now(),
      type,
      message,
      timestamp: new Date().toISOString()
    };
    notifs.unshift(newNotif);
    if (notifs.length > 50) notifs.pop();
    this.save("notifications", notifs);
    
    document.dispatchEvent(new CustomEvent("notification-added", { detail: newNotif }));
  }
};

function verifyOverdueAlerts() {
  const tasks = DB.get("tasks");
  const notifications = DB.get("notifications");
  const todayStr = new Date().toISOString().split('T')[0];
  
  tasks.forEach(task => {
    if (task.status !== "Completed" && task.dueDate < todayStr) {
      const exists = notifications.some(n => n.type === "Task Overdue" && n.message.includes(`'${task.name}'`));
      if (!exists) {
        DB.addNotification("Task Overdue", `Task '${task.name}' is overdue! (Due: ${task.dueDate})`);
      }
    }
  });
}

function calculateProjectHealth() {
  const tasks = DB.get("tasks");
  const issues = DB.get("issues");
  const todayStr = new Date().toISOString().split('T')[0];
  const overdueCount = tasks.filter(t => t.status !== "Completed" && t.dueDate < todayStr).length;
  const criticalIssuesCount = issues.filter(i => i.severity === "Critical" && i.status !== "Closed").length;
  if (overdueCount > 5) {
    return { status: "Delayed", class: "badge-health-delayed", reason: `More than 5 overdue tasks (${overdueCount} found)` };
  } else if (criticalIssuesCount > 3) {
    return { status: "At Risk", class: "badge-health-atrisk", reason: `More than 3 critical open issues (${criticalIssuesCount} found)` };
  } else {
    return { status: "On Track", class: "badge-health-ontrack", reason: "All metrics are within acceptable thresholds." };
  }
}

function triggerSkeletonLoader(callback, delay = 600) {
  const overlay = document.getElementById("loader-overlay");
  if (overlay) {
    overlay.classList.add("active");
  }
  setTimeout(() => {
    if (overlay) overlay.classList.remove("active");
    if (callback) callback();
  }, delay);
}

function renderSidebarAndHeader(activePageName) {
  const sidebarContainer = document.getElementById("sidebar-container");
  if (sidebarContainer) {
    sidebarContainer.innerHTML = `
      <div class="sidebar">
        <a href="dashboard.html" class="sidebar-logo">
          <i class="fas fa-cubes"></i>
          <span>Command Center</span>
        </a>
        <ul class="nav-menu">
          <li>
            <a href="dashboard.html" class="nav-item-link ${activePageName === 'dashboard' ? 'active' : ''}">
              <i class="fas fa-chart-line"></i> Dashboard
            </a>
          </li>
          <li>
            <a href="projects.html" class="nav-item-link ${activePageName === 'projects' ? 'active' : ''}">
              <i class="fas fa-folder"></i> Projects
            </a>
          </li>
          <li>
            <a href="tasks.html" class="nav-item-link ${activePageName === 'tasks' ? 'active' : ''}">
              <i class="fas fa-tasks"></i> Tasks
            </a>
          </li>
          <li>
            <a href="issues.html" class="nav-item-link ${activePageName === 'issues' ? 'active' : ''}">
              <i class="fas fa-exclamation-triangle"></i> Issues
            </a>
          </li>
          <li>
            <a href="releases.html" class="nav-item-link ${activePageName === 'releases' ? 'active' : ''}">
              <i class="fas fa-code-branch"></i> Releases
            </a>
          </li>
          <li>
            <a href="team.html" class="nav-item-link ${activePageName === 'team' ? 'active' : ''}">
              <i class="fas fa-users"></i> Team Workload
            </a>
          </li>
        </ul>
        <div class="mt-auto pt-4 border-top border-secondary text-center">
          <small class="text-muted">PCC v1.0</small>
        </div>
      </div>
    `;
  }
  const headerContainer = document.getElementById("header-container");
  if (headerContainer) {
    const pageTitles = {
      dashboard: "Command Center Dashboard",
      projects: "Project Portfolio Management",
      tasks: "Task Tracking Engine",
      issues: "Issue & Blocker Register",
      releases: "Release Schedule & Deliverables",
      team: "Team Resource & Workload Map"
    };
    headerContainer.innerHTML = `
      <div class="content-header">
        <div class="d-flex align-items-center gap-3">
          <button class="sidebar-toggler" onclick="toggleSidebar()" aria-label="Toggle Navigation">
            <i class="fas fa-bars"></i>
          </button>
          <div class="header-title">
            <h1>${pageTitles[activePageName] || 'Command Center'}</h1>
            <p class="text-muted mb-0 small">Project Delivery Management Portal</p>
          </div>
        </div>
        <div class="header-actions">
          <div class="position-relative">
            <button class="notification-bell" onclick="toggleNotificationPanel(event)" aria-label="Notifications">
              <i class="fas fa-bell text-light"></i>
              <span class="notification-count" id="notif-count">0</span>
            </button>
            <div class="notification-panel" id="notif-panel">
              <div class="notification-header">
                <span>Notifications</span>
                <button class="btn btn-sm btn-link text-decoration-none text-muted p-0" onclick="clearNotifications()">Clear All</button>
              </div>
              <ul class="notification-list" id="notif-list">
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  
  updateNotificationBadge();
}

function toggleNotificationPanel(event) {
  event.stopPropagation();
  const panel = document.getElementById("notif-panel");
  if (panel) {
    panel.classList.toggle("show");
    if (panel.classList.contains("show")) {
      renderNotificationsList();
    }
  }
}

function renderNotificationsList() {
  const notifList = document.getElementById("notif-list");
  if (!notifList) return;
  const notifs = DB.get("notifications");
  if (notifs.length === 0) {
    notifList.innerHTML = `<li class="notification-item text-center text-muted py-3">No new notifications</li>`;
    return;
  }
  notifList.innerHTML = notifs.map(n => `
    <li class="notification-item">
      <div class="fw-semibold">${n.type}</div>
      <div class="text-muted" style="font-size: 0.8rem; margin-top: 0.15rem;">${n.message}</div>
      <span class="notification-time">${formatTimeAgo(n.timestamp)}</span>
    </li>
  `).join("");
}

function updateNotificationBadge() {
  const badge = document.getElementById("notif-count");
  if (badge) {
    const count = DB.get("notifications").length;
    badge.innerText = count;
    badge.style.display = count > 0 ? "block" : "none";
  }
}

function clearNotifications() {
  DB.save("notifications", []);
  updateNotificationBadge();
  renderNotificationsList();
}

function formatTimeAgo(isoString) {
  const date = new Date(isoString);
  const seconds = Math.floor((new Date() - date) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return date.toLocaleDateString();
}

function toggleSidebar() {
  const sidebar = document.querySelector(".sidebar");
  if (sidebar) {
    sidebar.classList.toggle("show");
  }
}

window.addEventListener("click", () => {
  const panel = document.getElementById("notif-panel");
  if (panel) panel.classList.remove("show");
});

document.addEventListener("DOMContentLoaded", () => {
  DB.init();
  verifyOverdueAlerts();
  
  document.addEventListener("notification-added", () => {
    updateNotificationBadge();
  });
});