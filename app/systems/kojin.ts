import { node, step, type Operation, type Scenario } from "./model";

const orderRoute = "/api/v1/admin/orders";
const admin = node(
  1,
  "shield",
  "Admin API",
  "Hono · JWT",
  "A Cloudflare Worker checks the signed cookie or bearer JWT, then verifies the admin role. The active-role check can reuse a cached result or query Users and Roles.",
);
const access = step(1, "JWT verified. Active admin role confirmed.");
const unauthorized = (
  first: ReturnType<typeof step>,
  input: object,
): Scenario => ({
  name: "Missing token",
  input,
  events: [first, step(1, "401 · No token. Stop before validation.", true)],
  outcome: "401 Unauthorized",
  output: {
    success: false,
    authorized: false,
    isAuthorized: false,
    message: "Unauthorized: Missing authentication token",
  },
});
const item = {
  menuItemId: 7,
  variantId: 2,
  addOnIds: [3],
  price: 150,
  quantity: 2,
  isServed: false,
};
const cart = {
  customerName: null,
  customerNumber: null,
  status: "PENDING",
  paymentType: "UPI",
  redeemLoyaltyPoints: false,
  items: [item],
};
const submit = step(0, "POST " + orderRoute);
const valid = step(2, "Zod accepted the item IDs and quantity.");
const catalog = step(8, "D1 batch • catalog, payments and daily number.");
const priced = step(7, "(₹120 base + ₹20 variant + ₹10 extra) × 2 = ₹300.");
const orderChecks = [submit, access, valid, catalog];
const pricedOrder = [...orderChecks, priced];
const saved = step(6, "D1 batch • save order, payment, items and add-ons.");
const created = step(0, "201 Created · Refresh the live orders cache.");
const orderOutput = {
  success: true,
  message: "Order created successfully",
  data: {
    status: "PENDING",
    subtotalAmount: 300,
    discountAmount: 0,
    pointsEarned: 0,
    pointsRedeemed: 0,
  },
};
const priceQuery = `SELECT mv.menuItemId, mv.variantId, mv.price, v.name AS name
FROM MenuItemsVariants mv
JOIN Variants v ON mv.variantId = v.id
WHERE mv.variantId IN (?)
  AND mv.menuItemId IN (?);

SELECT id, price, name FROM AddOns
WHERE id IN (?) AND isActive = 1;`;

const orderNodes = [
  node(
    0,
    "screen",
    "Register",
    "RTK Query",
    "React builds the ticket with item, variant and add-on IDs. The mutation normalizes the saved order, updates the list if cached and invalidates the Orders tag.",
  ),
  admin,
  node(
    2,
    "code",
    "Order input",
    "Zod",
    "Validate the JSON before creating the order. Require at least one item, positive integer IDs and a quantity of at least one.",
  ),
  node(
    8,
    "store",
    "Catalog",
    "D1 · SQLite",
    "Deduplicate IDs. One batch reads menu and product prices, requested variants, active extras, active payment types and daily sequence data. The next number is one plus the larger of today’s count and maximum.",
  ),
  node(
    7,
    "compute",
    "Pricing",
    "TypeScript",
    "Match each variant to its menu item. Rebuild the unit price from base, variant and active add-ons, rounded to two decimals. Multiply by quantity and split eligible and ineligible totals. The client price is advisory.",
  ),
  node(
    6,
    "receipt",
    "Order write",
    "D1 · batch",
    "Prepare bound writes for Orders, Payment, OrderItems and OrderItemAddOns, with customer updates when applicable. Execute a second batch and build the response in memory without fetching the order again.",
  ),
];

const order: Operation = {
  name: "Create order",
  method: "POST " + orderRoute,
  nodes: orderNodes,
  scenarios: [
    {
      name: "Success",
      events: [...pricedOrder, saved, created],
      outcome: "201 Created",
      input: cart,
      output: orderOutput,
      sql: priceQuery,
    },
    {
      name: "Invalid quantity",
      input: { ...cart, items: [{ ...item, quantity: 0 }] },
      events: [
        submit,
        access,
        step(2, "400 · Quantity must be at least 1. No catalog read.", true),
      ],
      outcome: "400 Bad Request",
      output: { success: false, message: "Quantity must be at least 1" },
    },
    {
      name: "Inactive add-on",
      input: cart,
      events: [
        submit,
        access,
        valid,
        catalog,
        step(7, "400 · Add-on #3 is invalid or inactive. No writes.", true),
      ],
      outcome: "400 Bad Request",
      output: { success: false, message: "Add-on #3 is invalid or inactive" },
      sql: priceQuery,
    },
    unauthorized(submit, cart),
    {
      name: "Write failure",
      input: cart,
      events: [
        ...pricedOrder,
        step(6, "500 · The write batch failed. Reject the mutation.", true),
      ],
      outcome: "500 Server error",
      output: { success: false, message: "[database error omitted]" },
      sql: priceQuery,
    },
  ],
};

const phoneQuery = "SELECT * FROM Customers WHERE phone = ? LIMIT 1;";
const redeemInput = {
  ...cart,
  customerNumber: "[demo phone]",
  redeemLoyaltyPoints: true,
};
function redeem(
  name: string,
  balance: number,
  settings = { rate: 5, minimum: 10, quantity: item.quantity, excluded: 0 },
): Scenario {
  const { rate, minimum, quantity, excluded } = settings;
  const eligibleItem = { ...item, quantity };
  const eligible = eligibleItem.price * eligibleItem.quantity;
  const subtotal = eligible + excluded;
  const items = [eligibleItem];
  if (excluded)
    items.push({
      ...item,
      menuItemId: 8,
      addOnIds: [],
      price: excluded,
      quantity: 1,
    });
  const discount = balance >= minimum ? Math.min(balance, eligible) : 0;
  const earned = (eligible * rate) / 100;
  return {
    name,
    input: { ...redeemInput, items },
    sql: phoneQuery,
    outcome: "201 Created",
    events: [
      ...orderChecks,
      excluded
        ? step(7, `₹${subtotal} total. ₹${excluded} excluded from rewards.`)
        : priced,
      step(
        7,
        `Eligible ₹${eligible}. Balance ${balance} pts. Minimum ${minimum}.`,
      ),
      step(
        7,
        discount
          ? `Redeem ${discount} pts. Pay ₹${subtotal - discount}. Earn ${earned} pts.`
          : `Below minimum. Skip redemption and earn ${earned} pts.`,
      ),
      step(
        6,
        `Save the order and balance of ${balance - discount + earned} pts together.`,
      ),
      created,
    ],
    output: {
      ...orderOutput,
      data: {
        ...orderOutput.data,
        subtotalAmount: subtotal,
        eligibleSubtotalAmount: eligible,
        discountAmount: discount,
        pointsEarned: earned,
        pointsRedeemed: discount,
      },
    },
  };
}
const loyalty: Operation = {
  name: "Redeem loyalty points",
  method: order.method,
  nodes: orderNodes.map((n) =>
    n.id === 7
      ? node(
          7,
          "compute",
          "Loyalty",
          "Order service",
          "A phone lookup loads the customer balance and rewards settings. Each point covers ₹1 up to the eligible subtotal. Earnings use that subtotal before redemption. The Café settings scenario uses the screenshot’s 4% rate and one-point minimum. The other examples use 5% and a 10-point minimum.",
        )
      : n,
  ),
  scenarios: [
    redeem("Redeem points", 40),
    redeem("Below minimum", 4),
    redeem("Surplus points", 350),
    redeem("Café settings", 500, {
      rate: 4,
      minimum: 1,
      quantity: 3,
      excluded: 50,
    }),
  ],
};

const lookup: Operation = {
  name: "Look up customer",
  method: "GET /api/v1/customers/lookup?phone=…",
  nodes: [
    node(
      0,
      "screen",
      "Phone field",
      "React",
      "Normalize the input. Schedule a lookup only for ten digits and cancel stale results when the value changes.",
    ),
    node(
      1,
      "clock",
      "Debounce",
      "RTK Query",
      "After 300 ms without edits the form triggers the lazy customer lookup query.",
    ),
    node(
      2,
      "route",
      "Lookup",
      "Hono",
      "This route sits outside the admin group. It takes a phone query parameter and rejects an empty value.",
    ),
    node(
      8,
      "store",
      "Customer",
      "D1 · Prisma",
      "Load discount settings, then look up a Customers row by phone. A missing row or failed direct lookup falls back to Prisma findUnique.",
    ),
    node(
      7,
      "compute",
      "Eligibility",
      "TypeScript",
      "For an enabled program and enough points, cap points × discountPercentPerPoint at maxDiscountPercent. This lookup estimate differs from the order’s rupee redemption calculation.",
    ),
    node(
      6,
      "person",
      "Autofill",
      "React",
      "Only use the current phone’s result. Fill an empty or previously auto-filled name without overwriting manual edits.",
    ),
  ],
  scenarios: [true, false].map((found) => ({
    name: found ? "Match" : "No match",
    input: { phone: "[demo phone]" },
    outcome: "200 OK",
    sql: phoneQuery,
    events: [
      step(0, "Ten digits entered. Cancel any stale lookup."),
      step(1, "300 ms debounce. Trigger the lazy query."),
      step(2, "GET /api/v1/customers/lookup?phone=…"),
      step(
        8,
        found
          ? "Read settings and match the phone in D1."
          : "No D1 row. Prisma also finds no customer.",
      ),
      step(
        7,
        found
          ? "Check the minimum and cap the discount estimate."
          : "Return a null customer and zero eligibility.",
      ),
      step(
        6,
        found
          ? "200 OK · Autofill the customer name if untouched."
          : "200 OK · No customer to autofill.",
      ),
    ],
    output: {
      success: true,
      message: found ? "Customer found" : "Customer not registered",
      data: found
        ? { customer: { name: "Demo", loyaltyPoints: 40 } }
        : { customer: null, eligibleDiscountPercent: 0 },
    },
  })),
};

const statusInput = { status: "COMPLETED" };
const statusStart = [
  step(0, "PATCH " + orderRoute + "/:id/status"),
  step(0, "Optimistically patch the order list and detail."),
  access,
  step(2, "Zod accepts COMPLETED as an order status."),
];
const status: Operation = {
  name: "Complete order",
  method: "PATCH " + orderRoute + "/:id/status",
  nodes: [
    node(
      0,
      "screen",
      "Order list",
      "RTK Query",
      "Dispatch the status mutation and optimistically update both cached views while the response is pending.",
    ),
    admin,
    node(
      2,
      "code",
      "Status",
      "Zod",
      "Accept PENDING, PROCESSING, READY, COMPLETED or CANCELED. Delegate the status change to the shared order update service.",
    ),
    node(
      8,
      "store",
      "Order",
      "D1 · SQLite",
      "Resolve the database ID or public order number. A missing order stops the update with HTTP 404.",
    ),
    node(
      7,
      "receipt",
      "Line items",
      "D1 · SQLite",
      "Write the status, recalculate subtotals and check served items. Explicit completion marks all items served. Fetch the updated order.",
    ),
    node(
      6,
      "check",
      "Reconcile",
      "RTK Query",
      "Replace optimistic data with the normalized response. If the mutation rejects, undo the list and detail patches.",
    ),
  ],
  scenarios: [
    {
      name: "Success",
      input: statusInput,
      outcome: "200 OK",
      events: [
        ...statusStart,
        step(8, "Find the order and persist COMPLETED."),
        step(7, "Refresh totals. Mark every line served and reload."),
        step(6, "200 OK · Reconcile both cached views."),
      ],
      output: {
        success: true,
        message: "Order status updated successfully",
        data: statusInput,
      },
      sql: 'UPDATE "OrderItems" SET "isServed" = 1, "updatedAt" = ? WHERE "orderId" = ?;',
    },
    {
      name: "Order missing",
      input: statusInput,
      outcome: "404 Not Found",
      events: [
        ...statusStart,
        step(8, "404 · Neither order identifier matched.", true),
        step(6, "Undo both optimistic cache patches."),
      ],
      output: { success: false, message: "Order 'ORD-DEMO' not found" },
    },
  ],
};

function print(bill: boolean): Operation {
  const label = bill ? "Receipt" : "Kitchen ticket";
  const start = step(
    0,
    bill
      ? "Staff select Print bill for an existing order."
      : "Staff select Print KOT for an existing order.",
  );
  const ready = [
    start,
    step(1, "Use the active or restored serial port."),
    step(
      2,
      bill
        ? "Encode totals, discounts and payment details."
        : "Encode the live ticket in a 32-column layout.",
    ),
    step(8, "Queue the job. Open a fresh serial session."),
  ];
  const send = step(7, "Wake the printer and stream 32-byte chunks.");
  const done = step(6, "Drain, close the port and show a success toast.");
  const input = {
    orderId: "ORD-DEMO-13",
    ...(bill
      ? { paymentMethod: "UPI", pointsRedeemed: 0, total: 225 }
      : {
          items: [
            { name: "Bang Bang Mushroom", quantity: 1 },
            { name: "Creamy Dumpling", quantity: 1 },
          ],
        }),
  };
  return {
    name: bill ? "Print receipt" : "Print kitchen ticket",
    method:
      "Web Serial · " +
      (bill ? "buildOrderBillBytes" : "buildOrderKotBytes") +
      " → printKot",
    nodes: [
      node(
        0,
        "screen",
        "Live orders",
        "React",
        "Printing starts with an explicit staff action. Pending order IDs block duplicate clicks for the same print action.",
      ),
      node(
        1,
        "port",
        "Select port",
        "Web Serial",
        "Reuse the active port, restore a saved grant unless explicitly disconnected, or open a chooser. A cancelled selection stops the job.",
      ),
      node(
        2,
        "receipt",
        label,
        "ESC/POS",
        bill
          ? "Format a customer receipt with café details, totals, discounts and payment splits where applicable."
          : "Format the live order and its items as a 58 mm kitchen order ticket. Sanitize text for the printer.",
      ),
      node(
        8,
        "queue",
        "Print queue",
        "Promises",
        "Serialize jobs through a shared promise chain. Open a fresh session. An initial open error can retry once if the port has no pending transition.",
      ),
      node(
        7,
        "printer",
        "MPT-II",
        "Web Serial",
        "Send a 16-byte wake preamble. Write ESC/POS bytes in chunks of up to 32, drain the stream and release the writer. Close safely on error.",
      ),
      node(
        6,
        "check",
        "Feedback",
        "React",
        "Report the outcome and clear the pending flag. An interrupted write may have printed part of the ticket, so the app asks staff to check before retrying.",
      ),
    ],
    scenarios: [
      {
        name: "Connected",
        input,
        events: [...ready, send, done],
        outcome: "Sent to port",
      },
      {
        name: "No port selected",
        input,
        events: [
          start,
          step(1, "No saved port. Open the serial chooser."),
          step(1, "Selection cancelled. Show an error and stop.", true),
        ],
        outcome: "No port selected",
      },
      {
        name: "Port reopens",
        input,
        events: [
          ...ready,
          step(8, "Open failed. Port is free, so retry once."),
          send,
          done,
        ],
        outcome: "Sent to port",
      },
      {
        name: "Interrupted write",
        input,
        events: [
          ...ready,
          send,
          step(7, "Write failed. Release the writer and close safely.", true),
          step(6, "Check for a partial print before retrying."),
        ],
        outcome: "Print interrupted",
      },
    ],
  };
}

export const kojin = [
  order,
  loyalty,
  lookup,
  status,
  print(false),
  print(true),
];
