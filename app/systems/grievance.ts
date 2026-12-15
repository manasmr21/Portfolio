import { node, step, type Operation, type Scenario } from "./model";

const auth = node(
  1,
  "shield",
  "Access",
  "Passport JWT",
  "NestJS extracts the JWT from a cookie. Passport verifies it and loads the user account. The service checks the caller’s role for this operation.",
);
const ticket = {
  category_id: "2",
  sub_category_id: "4",
  subject: "Low water pressure",
  description: "Water pressure has dropped in the hostel washrooms.",
};
const scholarship = {
  category_id: "5",
  sub_category_id: "8",
  subject: "Scholarship verification delayed",
  description: "My application has been pending for over 60 days.",
};
const post = step(0, "POST /grievances · multipart form");
const checks = [
  post,
  step(1, "Verify the cookie JWT and require a student."),
  step(2, "Load the active profile and normalize form IDs."),
  step([3, 4, 5], "Read category, subcategory and active status in parallel."),
];
const fallback = step(8, "No exact rule. Try the category-wide rule.");
function submit(
  name: "Exact rule" | "Category fallback" | "No employee",
): Scenario {
  const categoryOnly = name === "Category fallback";
  const assigned = name !== "No employee";
  const employees = categoryOnly
    ? ["[HOD ID]", "[coordinator ID]"]
    : assigned
      ? ["[assistant superintendent ID]"]
      : [];
  return {
    name,
    input: categoryOnly ? scholarship : ticket,
    outcome: "201 Created",
    events: [
      ...checks,
      ...(categoryOnly ? [fallback] : []),
      step(
        8,
        categoryOnly
          ? "Fill both groups. Assign the HOD and coordinator."
          : assigned
            ? "Assign the hostel’s Assistant Superintendent."
            : "Rule found but no employee matched. Leave unassigned.",
      ),
      step(
        7,
        categoryOnly
          ? "Create an Urgent ticket with a 36-hour deadline."
          : "Create an Emergency ticket with a 24-hour deadline.",
      ),
      step(
        7,
        assigned
          ? "Reload and write assignment history in parallel. Start email."
          : "Reload without assignment history or email.",
      ),
      step(
        6,
        assigned
          ? "Record CREATE. Notify assigned staff and admins."
          : "Record CREATE and notify admins.",
      ),
      step(6, "201 Created · Return the enriched ticket."),
    ],
    output: {
      success: true,
      message: "Grievance created successfully",
      data: {
        current_escalation_level: 1,
        current_assigned_employee_id: employees,
      },
    },
  };
}

const submission: Operation = {
  name: "Submit grievance",
  method: "POST /grievances",
  nodes: [
    node(
      0,
      "screen",
      "Student",
      "React · Axios",
      "The sample shows the shared FormData fields. Water supply accepts an optional file. Scholarship also requires a graduation year, application date and proof. On success, show the public ticket number.",
    ),
    auth,
    node(
      2,
      "person",
      "Profile",
      "Sequelize",
      "Use the signed-in student’s email to find an active profile. Student, department, hostel, block and room come from that profile. Coerce numeric form fields.",
    ),
    node(
      3,
      "store",
      "Category",
      "PostgreSQL",
      "Read the active category with its grievance type. Its type supplies the department or hostel context for role resolution.",
    ),
    node(
      4,
      "store",
      "Subcategory",
      "PostgreSQL",
      "Look up the active subcategory concurrently with the category and status. Missing or inactive records return 404.",
    ),
    node(
      5,
      "store",
      "Status",
      "PostgreSQL",
      "Resolve the configured active ticket status. The service waits for all three lookups before evaluating the results.",
    ),
    node(
      8,
      "route",
      "Routing",
      "Rule evaluator",
      "Try active assignment_rule records for the category and subcategory first, then rules with a null subcategory. Each group takes the first match from ordered role targets. Deduplicate and cap the result at five employees. A rule can validly match nobody.",
    ),
    node(
      7,
      "receipt",
      "Ticket",
      "Sequelize",
      "Use the priority’s resolution hours to calculate sla_due_at. Insert grievance_details at level 1. Reload the ticket alongside grievance_execution writes. Start direct assignment emails without awaiting delivery. This path does not enqueue a campaign.",
    ),
    node(
      6,
      "signal",
      "Notify",
      "Socket.IO",
      "Attempt a CREATE audit entry. Start employee and admin notifications without waiting for delivery. Each saved notification emits newNotification to a user room. Return the ticket with role information.",
    ),
  ],
  scenarios: [
    submit("Exact rule"),
    submit("Category fallback"),
    submit("No employee"),
    {
      name: "No routing rule",
      input: ticket,
      events: [
        ...checks,
        fallback,
        step(8, "400 · No rule configured. Do not create a ticket.", true),
      ],
      outcome: "400 Bad Request",
      output: { statusCode: 400, message: "Assignment rule is not configured" },
    },
    {
      name: "Non-student",
      input: ticket,
      events: [
        post,
        step(1, "403 · Authenticated, but the student role is required.", true),
      ],
      outcome: "403 Forbidden",
      output: {
        statusCode: 403,
        message: "Access denied. Student role required.",
      },
    },
    {
      name: "No session",
      input: ticket,
      events: [post, step(1, "401 · Passport rejected the missing JWT.", true)],
      outcome: "401 Unauthorized",
      output: { statusCode: 401, message: "Unauthorized" },
    },
  ],
};

const staff = node(
  0,
  "screen",
  "Staff UI",
  "React · Axios",
  "Send a credentialed PATCH request. Assignments have their own endpoint and do not pass through the general status update.",
);
const notify = node(
  6,
  "signal",
  "Notify",
  "Socket.IO",
  "Save notifications, then emit newNotification to user rooms for the affected student, employees and admins. The service catches notification errors separately from the database mutation.",
);
const assignStart = [
  step(0, "PATCH /grievances/:id/assign"),
  step(1, "Reject students. Require 1–5 employee IDs."),
];
const assignees = { employee_ids: ["[employee ID]"] };
const assign: Operation = {
  name: "Assign employee",
  method: "PATCH /grievances/:id/assign",
  nodes: [
    staff,
    auth,
    node(
      2,
      "person",
      "Employees",
      "Sequelize",
      "Load the grievance and target employees with their primary roles. Reject missing or inactive employees and Student or Admin targets.",
    ),
    node(
      8,
      "store",
      "Assignment",
      "PostgreSQL",
      "Replace current_assigned_employee_id with the validated array of employee IDs.",
    ),
    node(
      7,
      "mail",
      "Email + audit",
      "NestJS",
      "Start assignment emails in the background, reload the ticket and attempt to record the assignment change in audit_logs.",
    ),
    notify,
  ],
  scenarios: [
    {
      name: "Success",
      input: assignees,
      events: [
        ...assignStart,
        step(2, "Find the ticket and validate active employee roles."),
        step(8, "Replace the assigned employee list."),
        step(7, "Start email, reload and record an UPDATE audit."),
        step(6, "Notify staff, student and admins. Return 200 OK."),
      ],
      outcome: "200 OK",
      output: { success: true, message: "Grievance assigned successfully" },
    },
    {
      name: "Inactive employee",
      input: assignees,
      events: [
        ...assignStart,
        step(2, "400 · Inactive target. Keep the original assignment.", true),
      ],
      outcome: "400 Bad Request",
      output: {
        statusCode: 400,
        message: "One or more target employees are inactive",
      },
    },
  ],
};

const statusInput = { status_id: 3 };
const patch = step(0, "PATCH /grievances/:id");
const status: Operation = {
  name: "Update ticket status",
  method: "PATCH /grievances/:id",
  nodes: [
    staff,
    auth,
    node(
      2,
      "code",
      "Field policy",
      "NestJS",
      "Remove assignment fields. Students must own the ticket and cannot set status or priority. This example follows a staff status update.",
    ),
    node(
      8,
      "store",
      "Ticket",
      "Sequelize",
      "Apply allowed fields on grievance_details and reload the ticket including the status and assigned employees.",
    ),
    node(
      7,
      "receipt",
      "Audit check",
      "NestJS",
      "An UPDATE audit requires a change summary. The comparison uses the instance after update, so an ordinary status patch may produce no audit row.",
    ),
    notify,
  ],
  scenarios: [
    {
      name: "Staff update",
      input: statusInput,
      events: [
        patch,
        step(1, "Load caller role and the existing grievance."),
        step(2, "Allow staff status changes. Strip assignment fields."),
        step(8, "Update and reload the ticket with its relations."),
        step(7, "Compare with the updated instance. No audit diff here."),
        step(6, "GRIEVANCE_UPDATED · Notify users and return 200."),
      ],
      outcome: "200 OK",
      output: {
        success: true,
        message: "Grievance updated successfully",
        data: statusInput,
      },
    },
    {
      name: "Wrong owner",
      input: statusInput,
      events: [
        patch,
        step(1, "Load the student role and target grievance."),
        step(2, "403 · Student does not own this ticket.", true),
      ],
      outcome: "403 Forbidden",
      output: {
        statusCode: 403,
        message: "You are not authorized to update this grievance",
      },
    },
  ],
};

const overdue = [
  step(0, "Hourly check · Asia/Kolkata"),
  step(1, "Find overdue tickets. Exclude resolved and closed."),
  step(2, "Recheck the deadline and load active stages."),
];
const sla: Operation = {
  name: "Escalate overdue ticket",
  method: "NestJS Schedule · EVERY_HOUR",
  nodes: [
    node(
      0,
      "clock",
      "Scheduler",
      "NestJS Cron",
      "Every hour the scheduler scans for breached deadlines, then checks each candidate separately. This simulation follows one overdue hostel ticket.",
    ),
    node(
      1,
      "store",
      "Overdue",
      "Sequelize",
      "Filter for sla_due_at before the current time. Exclude resolved and closed tickets. Reload and check again before escalating.",
    ),
    node(
      2,
      "route",
      "Stage rules",
      "NestJS",
      "Read active escalation levels for the category and subcategory. Sort by workflow stage and find the next higher stage.",
    ),
    node(
      8,
      "person",
      "Role match",
      "Sequelize",
      "Find employees matching configured roles and scope. If needed, look for a lower eligible stage above the current one. Abort the escalation if no one qualifies.",
    ),
    node(
      7,
      "store",
      "Escalate",
      "PostgreSQL",
      "Start execution history writes, update the assignment and level, then await the writes. Reset the deadline if the new priority supplies resolution hours.",
    ),
    node(
      6,
      "mail",
      "Follow-up",
      "Mail + sockets",
      "Await the escalation emails as a group, attempt an UPDATE audit, then notify the new employees, student and admins.",
    ),
  ],
  scenarios: [
    {
      name: "Next stage",
      events: [
        ...overdue,
        step(8, "Find eligible employees for the next stage."),
        step(7, "Write history, change assignees and refresh the SLA."),
        step(6, "Await escalation emails, then audit and notify."),
      ],
      outcome: "Escalated",
    },
    {
      name: "Final stage",
      events: [
        ...overdue,
        step(2, "Already at the highest stage. Skip this ticket."),
      ],
      outcome: "Skipped",
    },
    {
      name: "No eligible staff",
      events: [
        ...overdue,
        step(8, "No eligible employee above this stage. Stop.", true),
      ],
      outcome: "No reassignment",
    },
  ],
};

const chatInput = { chatId: "[room ID]", message: "Is there an update?" };
const enter = [
  step(0, "Connect the chat socket."),
  step(1, "Verify JWT and associate the socket with its user."),
  step(2, "joinChat · Load the chat and check membership."),
];
const chat: Operation = {
  name: "Send chat message",
  method: "Socket.IO · joinChat → sendMessage",
  nodes: [
    node(
      0,
      "screen",
      "Chat panel",
      "React",
      "The chat hook opens a socket, joins on connect and listens for newMessage. Chat state is local to the hook.",
    ),
    node(
      1,
      "shield",
      "Handshake",
      "JWT",
      "The gateway checks for a cookie or handshake token, verifies it and stores the user on the socket.",
    ),
    node(
      2,
      "person",
      "Room access",
      "Socket.IO",
      "Read grievance_chats. The account must match user1_id or belong to user2_ids before joining the chat ID room.",
    ),
    node(
      8,
      "chat",
      "Message",
      "NestJS",
      "On sendMessage, fetch the chat and check membership again. Reject a sender who no longer belongs to the chat.",
    ),
    node(
      7,
      "store",
      "Persist",
      "Sequelize",
      "Save chat_id, sender_id and message in grievance_messages. Reload the sender and attach the primary role.",
    ),
    node(
      6,
      "signal",
      "Broadcast",
      "Socket.IO",
      "Emit newMessage with the enriched message to the chat ID room. The React listener updates the conversation.",
    ),
  ],
  scenarios: [
    {
      name: "Participant",
      input: chatInput,
      events: [
        ...enter,
        step(8, "joinedChat · Send message. Recheck membership."),
        step(7, "Insert the message and reload sender details."),
        step(6, "newMessage · Broadcast to the chat room."),
      ],
      outcome: "newMessage",
      output: {
        chat_id: "[room ID]",
        sender_id: 1,
        message: chatInput.message,
      },
    },
    {
      name: "Access removed",
      input: chatInput,
      events: [
        ...enter,
        step(8, "sendMessage · Membership revoked. Emit error.", true),
      ],
      outcome: "Socket error",
      output: { message: "Unauthorized to send messages in this chat" },
    },
  ],
};

const campaignInput = {
  subject: "Library hours",
  message: "The updated schedule is available.",
};
const queue = [
  step(0, "POST /mail-campaigns · Admin sends a bulletin."),
  step(1, "Check admin, content and eligible active students."),
  step(2, "Commit campaign and recipients in one transaction."),
  step(8, "Queue orchestration, audit CREATE and return 201."),
  step(8, "Group pending IDs and enqueue mail-batch-send jobs."),
];
function campaignScenario(
  name: string,
  extra: ReturnType<typeof step>[],
  failed = false,
): Scenario {
  return {
    name,
    input: campaignInput,
    events: [
      ...queue,
      ...extra,
      step(
        7,
        failed
          ? "Send failed. Record the recipient failure."
          : "Personalize and send. Record the recipient result.",
        failed,
      ),
      step(
        6,
        failed
          ? "campaignProgress · All recipients failed."
          : "campaignProgress · No pending recipients. Complete.",
      ),
    ],
    outcome: failed ? "Campaign failed" : "Campaign complete",
    output: {
      success: true,
      message: "Mail campaign queued successfully",
      data: { campaignId: 1, status: "queued", total: 1 },
    },
  };
}
const mail: Operation = {
  name: "Process email campaign",
  method: "POST /mail-campaigns",
  nodes: [
    node(
      0,
      "screen",
      "Campaign",
      "React · Axios",
      "An admin initiates a bulk student campaign. This is separate from ticket assignment emails. This sample has one eligible recipient.",
    ),
    auth,
    node(
      2,
      "store",
      "Recipients",
      "PostgreSQL",
      "Select active students with email. In a Sequelize transaction create mail_campaigns and bulk insert mail_campaign_recipients in chunks.",
    ),
    node(
      8,
      "queue",
      "Job queue",
      "pg-boss",
      "Enqueue mail-campaign-orchestrate and attempt a CREATE audit. The HTTP response acknowledges queuing only. Independently, a worker sets running and splits pending recipient IDs into mail-batch-send jobs.",
    ),
    node(
      7,
      "mail",
      "Delivery",
      "SMTP",
      "Process pending recipients sequentially per batch. Check cancellation, recheck student eligibility and personalize the message. Only recognized SMTP rate limits trigger the recipient retry loop with increasing delay.",
    ),
    node(
      6,
      "signal",
      "Progress",
      "Socket.IO",
      "Emit campaignProgress as recipients finish. After pending reaches zero, refresh counts. All failed means failed, otherwise the campaign is completed.",
    ),
  ],
  scenarios: [
    campaignScenario("Success", []),
    campaignScenario("Rate limited", [
      step(7, "SMTP rate limit. Wait before the next attempt."),
      step(7, "Retry this recipient after the configured delay."),
    ]),
    campaignScenario(
      "Send failed",
      [step(7, "Non-rate-limit error. No recipient retry.")],
      true,
    ),
  ],
};

export const grievance = [submission, assign, status, sla, chat, mail];
