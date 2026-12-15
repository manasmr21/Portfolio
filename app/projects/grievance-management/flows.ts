import { screen } from "../workflows";

const admin = "Administrator";
const student = "Student";
const hod = "Head of department";
const vc = "Vice Chancellor";

export const flows = [
  {
    name: "Hostel grievance",
    steps: [
      screen(
        "submit-grievance-hostel",
        student,
        "Report low water pressure",
        "The student chooses Infrastructure → Water supply. Their hostel, block and room come from their profile. They can attach a photo before submitting.",
        "Submit grievance",
      ),
      screen(
        "admin-assignment-rule-builder-modal",
        admin,
        "Route the ticket",
        "The water supply rule tries the Assistant Superintendent first, then the Superintendent if needed. The first available person takes the case.",
        "Submit grievance",
      ),
      screen(
        "admin-sla-escalation-designer",
        admin,
        "Set the deadline",
        "Emergency priority gives staff 24 hours. If the complaint is still open after that, the first escalation goes to the Superintendent.",
        "Escalate overdue ticket",
      ),
      screen(
        "grievance-detail-timeline",
        student,
        "Follow the escalation",
        "Ticket 1041 goes under review on 11 December. A day after submission, it moves to the Superintendent. Staff mark it resolved at 5:15 pm.",
        "Escalate overdue ticket",
      ),
      screen(
        "grievance-detail-conversation",
        student,
        "Confirm the repair",
        "Staff report that they replaced a valve and tested the pump. The student replies in the same conversation to confirm that water is flowing again.",
        "Send chat message",
      ),
      screen(
        "grievance-reopen-modal",
        student,
        "Reopen if needed",
        "If pressure drops again, the student can give a reason and request another review. This example stops before they submit the request.",
      ),
    ],
  },
  {
    name: "Scholarship grievance",
    steps: [
      screen(
        "submit-grievance-academic-scholarship",
        student,
        "Document the delay",
        "Selecting Scholarship adds the academic department, graduation year and application date. The student must attach proof of the application.",
        "Submit grievance",
        "Category fallback",
      ),
      screen(
        "admin-assignment-rules",
        admin,
        "Assign two reviewers",
        "The Scholarship rule covers every subcategory. Two assignment groups bring in the department head and coordinator together, with Urgent priority.",
        "Submit grievance",
        "Category fallback",
      ),
      screen(
        "hod-my-assigned",
        hod,
        "Find the application",
        "The department queue shows ticket 1042 under review. Staff can narrow the queue by category, priority, status or department.",
      ),
      screen(
        "hod-grievance-detail",
        hod,
        "Review and reply",
        "Both reviewers are selected. The department head replies that the documents were forwarded and can request more information, reassign the ticket or resolve it.",
        "Assign employee",
      ),
      screen(
        "student-notifications",
        student,
        "Receive an update",
        "The status alert identifies ticket 1042 and its move to Under Review. The student can return to the ticket for the full conversation.",
        "Update ticket status",
      ),
    ],
  },
  {
    name: "Registration & approval",
    steps: [
      screen(
        "register-step1-details",
        student,
        "Create an account",
        "The student enters their department and contact details. Hostel residents also identify their accommodation.",
      ),
      screen(
        "register-step2-verify-otp",
        student,
        "Verify the email",
        "The student enters a six-digit code sent to their email address.",
      ),
      screen(
        "register-step3-complete",
        student,
        "Wait for approval",
        "Email verification sends the application to the department. The student receives credentials after approval.",
      ),
      screen(
        "hod-student-registrations-pending",
        hod,
        "Review registrations",
        "The department head reviews pending applications and can approve or reject each one.",
      ),
      screen(
        "hod-student-registrations-reject-modal",
        hod,
        "Explain a rejection",
        "If the department cannot verify a registration, the reviewer can explain which document the student should provide.",
      ),
    ],
  },
  {
    name: "Sign-in & recovery",
    steps: [
      screen(
        "login",
        "Account holder",
        "Sign in",
        "Students and staff use the same sign-in form. The page also links to registration and password recovery.",
      ),
      screen(
        "choose-dashboard-multirole",
        "Staff",
        "Choose a dashboard",
        "People who hold several roles can choose which workspace to open after signing in.",
      ),
      screen(
        "forgot-password-form",
        "Account holder",
        "Request a reset",
        "Anyone who forgets their password can request a reset link using their registered email.",
      ),
      screen(
        "forgot-password-sent",
        "Account holder",
        "Check the inbox",
        "The confirmation directs the account holder to their email for the reset link.",
      ),
      screen(
        "reset-password-form",
        "Account holder",
        "Set a new password",
        "The reset form explains the password requirements and asks for confirmation.",
      ),
    ],
  },
  {
    name: "Student dashboard",
    steps: [
      screen(
        "student-dashboard",
        student,
        "Choose a task",
        "Quick links lead to submission, existing tickets, notifications, profile settings and help.",
      ),
      screen(
        "submit-grievance-success-modal",
        student,
        "Save a tracking number",
        "After a successful submission, the portal returns a ticket number. This separate example shows a new ticket, 1043.",
        "Submit grievance",
      ),
      screen(
        "my-grievances-list",
        student,
        "Check existing tickets",
        "The list shows the resolved water complaint, the scholarship case under review and a reopened Wi-Fi issue. Each has its own history.",
      ),
      screen(
        "student-profile",
        student,
        "Check profile details",
        "Students can review their department, accommodation and connected sessions.",
      ),
      screen(
        "student-profile-edit-modal",
        student,
        "Update accommodation",
        "The student can edit contact and hostel details. The academic department is read-only.",
      ),
      screen(
        "help-faq",
        student,
        "Browse help topics",
        "The help center groups questions about submission, assignment, tracking and deadlines.",
      ),
      screen(
        "contact-support",
        student,
        "Handle restricted access",
        "In this example the support link opens an access-denied screen. The student can return to the dashboard or go back.",
      ),
    ],
  },
  {
    name: "Department & hostel staff",
    steps: [
      screen(
        "hod-dashboard",
        hod,
        "Open the staff dashboard",
        "Staff can jump to their assigned cases, registration requests, alerts and profile.",
      ),
      screen(
        "hod-my-assigned",
        hod,
        "Filter assigned tickets",
        "Priority, due date and status help reviewers decide what needs attention first.",
      ),
      screen(
        "hod-grievance-detail",
        hod,
        "Manage a ticket",
        "The staff panel brings assignment, priority, conversation and resolution actions together.",
        "Update ticket status",
      ),
      screen(
        "hod-profile",
        hod,
        "Check department scope",
        "The profile distinguishes the active department from all departments assigned to a staff member.",
      ),
      screen(
        "warden-hostel-assignment",
        "Warden",
        "Find a resident",
        "The warden checks which students already have a room and who still needs a placement.",
      ),
      screen(
        "warden-hostel-assignment-modal",
        "Warden",
        "Assign a room",
        "The warden chooses a hostel, block and room. This placement supplies context for future hostel complaints.",
      ),
    ],
  },
  {
    name: "Vice Chancellor overview",
    steps: [
      screen(
        "vc-executive-dashboard",
        vc,
        "Read the overview",
        "The dashboard shows 342 grievances, with 238 resolved and 104 pending. Charts separate hostel and academic cases.",
      ),
      screen(
        "vc-kpi-drilldown-modal",
        vc,
        "Inspect the cases",
        "Opening a dashboard total reveals a searchable list with category, assigned staff and status.",
      ),
      screen(
        "vc-grievance-drawer",
        vc,
        "Read a ticket",
        "The read-only drawer shows the same resolved water supply ticket, 1041, without staff editing controls.",
      ),
      screen(
        "vc-category-breakdown-modal",
        vc,
        "Compare categories",
        "The category breakdown separates academic cases from hostel cases and opens into subcategories.",
      ),
      screen(
        "vc-department-wise-view",
        vc,
        "Compare departments",
        "The department view places grievance counts alongside registration totals and pending approvals.",
      ),
    ],
  },
  {
    name: "Grievance administration",
    steps: [
      screen(
        "admin-dashboard",
        admin,
        "Open operations",
        "Administrators can manage grievances, configure the institution and review compliance records.",
      ),
      screen(
        "admin-manage-grievances",
        admin,
        "Filter the queue",
        "The university-wide queue combines category and priority filters with status totals across departments and hostels.",
      ),
      screen(
        "admin-grievance-detail-modal",
        admin,
        "Inspect the complaint",
        "The details for ticket 1041 show the original description, emergency priority and the staff associated with the repair.",
      ),
      screen(
        "admin-grievance-track-modal",
        admin,
        "Trace the handoff",
        "The tracking tab brings together assignment history, status changes and the service deadline.",
        "Escalate overdue ticket",
      ),
      screen(
        "admin-notifications",
        admin,
        "Review system alerts",
        "The event feed includes new assignments, status updates, reopened tickets and overdue cases.",
      ),
      screen(
        "admin-audit-logs",
        admin,
        "Audit changes",
        "Administrators can filter recorded activity by date, actor, action and the type of record affected.",
      ),
    ],
  },
  {
    name: "Routing & escalation",
    steps: [
      screen(
        "admin-categories",
        admin,
        "Group issues",
        "Categories organize the choices on the student form. Infrastructure includes water, electricity and sanitation.",
      ),
      screen(
        "admin-add-category-modal",
        admin,
        "Set the category type",
        "The category type determines whether the ticket needs hostel or academic context.",
      ),
      screen(
        "admin-ticket-statuses",
        admin,
        "Define ticket states",
        "The status list includes Under Review, Escalated, Resolved and Reopened.",
        "Update ticket status",
      ),
      screen(
        "admin-ticket-priorities",
        admin,
        "Choose time limits",
        "Emergency cases have 24 hours, Urgent cases have 36 and Routine cases have 72.",
      ),
      screen(
        "admin-assignment-rules",
        admin,
        "Match a rule",
        "The service looks for a category and subcategory match first. A category-wide rule can cover the remaining cases.",
        "Submit grievance",
      ),
      screen(
        "admin-assignment-rule-builder-modal",
        admin,
        "Order the roles",
        "Each group fills one seat. Roles within the group are tried in order, while additional groups can assign more people.",
      ),
      screen(
        "admin-sla-escalation-designer",
        admin,
        "Design the escalation",
        "For water supply, unresolved tickets can move from the Superintendent to the Warden and Chairperson PGC, then to the Registrar.",
        "Escalate overdue ticket",
      ),
    ],
  },
  {
    name: "People & permissions",
    steps: [
      screen(
        "admin-roles",
        admin,
        "Review scopes",
        "Roles apply globally, within a department or within a hostel. The scope determines which staff are eligible for a ticket.",
      ),
      screen(
        "admin-add-role-modal",
        admin,
        "Create a role",
        "The administrator supplies a role name, a unique code and its assignment scope.",
      ),
      screen(
        "admin-manage-users",
        admin,
        "Manage accounts",
        "Search accounts by role or status and check which users are active.",
      ),
      screen(
        "admin-add-user-modal",
        admin,
        "Add an employee",
        "The account form accepts more than one role for a staff member.",
      ),
      screen(
        "admin-menu-manager-tree",
        admin,
        "Organize navigation",
        "The menu tree groups operational tools, master data and compliance pages.",
      ),
      screen(
        "admin-add-menu-modal",
        admin,
        "Add a menu item",
        "The administrator sets the page, parent folder and permissions for a navigation entry.",
      ),
      screen(
        "admin-profile",
        admin,
        "Review account security",
        "The admin profile offers a password reset link and controls for connected sessions.",
      ),
    ],
  },
  {
    name: "Hostels & departments",
    steps: [
      screen(
        "admin-hostel-management",
        admin,
        "Review hostels",
        "Each hostel has designated officers, blocks and rooms.",
      ),
      screen(
        "admin-hostel-blocks-rooms",
        admin,
        "Manage rooms",
        "Blocks organize room numbers for student placement.",
      ),
      screen(
        "admin-departments",
        admin,
        "Review departments",
        "The department directory links academic units to their heads and coordinators.",
      ),
      screen(
        "admin-department-add-modal",
        admin,
        "Add a department",
        "The administrator supplies a department code and building and can designate the head and coordinator.",
      ),
    ],
  },
  {
    name: "Reports & bulk mail",
    steps: [
      screen(
        "admin-reports-all",
        admin,
        "Report by category",
        "Filter the university’s grievance totals by date or category and export the results to Excel or PDF.",
      ),
      screen(
        "admin-reports-department",
        admin,
        "Compare departments",
        "The department report pairs ticket outcomes with student registration figures.",
      ),
      screen(
        "admin-reports-hostel",
        admin,
        "Compare hostels",
        "The hostel report shows the distribution of pending, resolved and reopened grievances alongside resident counts.",
      ),
      screen(
        "admin-bulk-mail-campaign",
        admin,
        "Track a bulletin",
        "A separate bulk email campaign reaches active students. The progress panel shows sent, failed and pending messages while the queue runs.",
        "Process email campaign",
      ),
    ],
  },
];
