
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';

const modules = [
  {
    title: 'Employee & Shift Management',
    description: 'Manage employees, shifts and staff rosters.',
    path: '/employee-shift',
    buttonText: 'View Employees & Shifts',
    icon: 'employees',
    iconColor: '#2563eb',
    iconBackground: '#e8f1ff',
    cardBorder: '#cbdcf5',
    linkColor: '#1d4ed8',
  },
  {
    title: 'Attendance, Leave & Overtime',
    description: 'Track attendance, leave requests and overtime.',
    path: '/attendance-leave-overtime',
    buttonText: 'View Attendance & Leave',
    icon: 'attendance',
    iconColor: '#0d9488',
    iconBackground: '#e5f7f2',
    cardBorder: '#bfe3d9',
    linkColor: '#0f766e',
  },
  {
    title: 'Daily Task & Shift Handover',
    description: 'Organise tasks, checklists and shift handovers.',
    path: '/task-handover',
    buttonText: 'View Tasks & Handovers',
    icon: 'tasks',
    iconColor: '#d97706',
    iconBackground: '#fff2d8',
    cardBorder: '#efdfb7',
    linkColor: '#92400e',
  },
  {
    title: 'Staff Incident & Corrective Action',
    description: 'Record incidents and track corrective actions.',
    path: '/incident-corrective-action',
    buttonText: 'View Incidents & Actions',
    icon: 'incidents',
    iconColor: '#dc2626',
    iconBackground: '#fde8e8',
    cardBorder: '#efced2',
    linkColor: '#b91c1c',
  },
];

function ModuleIcon({ type }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === 'employees' && (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20v-2a6 6 0 0 1 12 0v2" />
          <path d="M17 5a3 3 0 0 1 0 6" />
          <path d="M18 14a5 5 0 0 1 3 5v1" />
        </>
      )}

      {type === 'attendance' && (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4" />
          <path d="M8 3v4" />
          <path d="M3 10h18" />
          <path d="m8 16 3 3 5-6" />
        </>
      )}

      {type === 'tasks' && (
        <>
          <rect x="5" y="4" width="14" height="18" rx="2" />
          <path d="M9 4.5h6" />
          <path d="m8 11 1.5 1.5L12 10" />
          <path d="M14 11h2" />
          <path d="m8 17 1.5 1.5L12 16" />
          <path d="M14 17h2" />
        </>
      )}

      {type === 'incidents' && (
        <>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="M12 8v5" />
          <path d="M12 17h.01" />
        </>
      )}
    </svg>
  );
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {diagonal ? (
        <>
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </>
      ) : (
        <>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </>
      )}
    </svg>
  );
}

function Dashboard() {
  const { user } = useAuth();

  const employeeName =
    user?.fullName || user?.username || 'Team Member';

  return (
    <div>
      <div className="mb-4">
        <h2 className="mb-1">Dashboard</h2>

        <p className="mb-0">
          Welcome, {employeeName}! Select a module to continue
          your work at Digana Pharmacy.
        </p>
      </div>

      <div className="dashboard-module-grid">
        {modules.map((module) => (
          <div
            className="dashboard-module-item"
            key={module.path}
          >
            <Link
              to={module.path}
              className="dashboard-module-card"
              style={{
                '--module-color': module.iconColor,
                '--module-background': module.iconBackground,
                '--module-border': module.cardBorder,
                '--module-link-color': module.linkColor,
              }}
            >
              <div className="dashboard-module-top">
                <div className="dashboard-module-icon">
                  <ModuleIcon type={module.icon} />
                </div>

                <span className="dashboard-module-corner-arrow">
                  <ArrowIcon diagonal />
                </span>
              </div>

              <div className="dashboard-module-content">
                <h3 className="dashboard-module-title">
                  {module.title}
                </h3>

                <p className="dashboard-module-description">
                  {module.description}
                </p>
              </div>

              <div className="dashboard-module-footer">
                <span>{module.buttonText}</span>

                <span className="dashboard-module-arrow">
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
