import { screen, type Workflow } from "../workflows";

const admin = "Administrator";
const cashier = "Cashier";
const manager = "Café manager";

export const flows: Workflow[] = [
  {
    name: "Orders & checkout",
    steps: [
      screen(
        "pos-terminal",
        cashier,
        "Start a ticket",
        "The cashier can search 84 dishes, choose a size and add extras. This register is empty. The simulation shows how the server prices a sample order.",
        "Create order",
      ),
      screen(
        "orders-live",
        "Kitchen",
        "Check the live queue",
        "The kitchen tracks orders in preparation and ready for service. The queue is empty here. Completing a ticket moves it to history.",
        "Complete order",
      ),
      screen(
        "orders-history",
        cashier,
        "Find order #13",
        "The first row shows a completed dine-in order paid by UPI. Both dishes were served at a total of ₹225.",
      ),
      screen(
        "order-details-modal",
        cashier,
        "Check the bill",
        "Bang Bang Mushroom costs ₹136 and Creamy Dumpling costs ₹89. The cashier can print a receipt for the ₹225 payment or a separate kitchen ticket.",
        "Print receipt",
      ),
      screen(
        "billings-and-payments",
        manager,
        "Match the payment",
        "The first settlement matches order #13 by its ID ending in 9390, the ₹225 total and the 9:05 pm payment on 14 December.",
      ),
    ],
  },
  {
    name: "Kitchen & receipt printing",
    steps: [
      screen(
        "kot-printer",
        admin,
        "Choose a printer",
        "The register uses Web Serial to connect to a 58 mm MPT-II printer. This workstation has no port selected. Try cancelling the port chooser in the simulation.",
        "Print kitchen ticket",
        "No port selected",
      ),
      screen(
        "order-details-modal",
        cashier,
        "Send a kitchen ticket",
        "Print KOT sends the dishes and quantities to the kitchen. In the connected example, the browser queues the job and writes it to the printer in small batches.",
        "Print kitchen ticket",
        "Connected",
      ),
      screen(
        "orders-history",
        cashier,
        "Locate a paid order",
        "Staff can search order history and reopen the details of a completed sale when a customer needs a receipt.",
      ),
      screen(
        "order-details-modal",
        cashier,
        "Print the receipt",
        "Print Bill includes prices, the total and payment details. If printing stops midway, staff should check the paper before sending the job again.",
        "Print receipt",
        "Interrupted write",
      ),
    ],
  },
  {
    name: "Customers & loyalty",
    steps: [
      screen(
        "customers",
        cashier,
        "Find a returning customer",
        "The directory shows points, past orders and lifetime spend. At the register, a phone lookup can retrieve a returning customer’s balance.",
        "Look up customer",
        "Match",
      ),
      screen(
        "discounts-loyalty",
        manager,
        "Test a redemption",
        "Of a ₹500 order, ₹450 qualifies for rewards. The customer spends 450 points, pays the excluded ₹50 and earns 18 points at 4%. That leaves 68 points.",
        "Redeem loyalty points",
        "Café settings",
      ),
    ],
  },
  {
    name: "Catalog & digital menu",
    steps: [
      screen(
        "categories",
        manager,
        "Organize the catalog",
        "Food and Drinks are the two top-level categories. Staff can add subcategories when a section needs a finer breakdown.",
      ),
      screen(
        "products",
        manager,
        "Define the products",
        "Each product has a name, description and category. The catalog includes 90 active products, from fruit mochi to coffee.",
      ),
      screen(
        "menu",
        manager,
        "Build menu groups",
        "Staff group dishes into sections such as Desserts and Hot Beverages. A switch controls whether a group is live.",
      ),
      screen(
        "variants",
        manager,
        "Set portion sizes",
        "Regular and Large are available across 35 linked dishes. The register uses the chosen size when pricing the order.",
        "Create order",
      ),
      screen(
        "addons",
        manager,
        "Price the extras",
        "A scoop of popping boba costs ₹40. Staff can turn extras on or off. The simulation shows what happens if an extra becomes unavailable.",
        "Create order",
        "Inactive add-on",
      ),
      screen(
        "menu-preview",
        manager,
        "Preview the full menu",
        "Open the complete customer menu and scroll through the groups. Peach Perfect appears with both portion prices and an optional ₹40 scoop of boba.",
      ),
    ],
  },
  {
    name: "Reports & payments",
    steps: [
      screen(
        "revenue-7d",
        manager,
        "Compare daily sales",
        "The seven-day report shows ₹18,110 in net sales. Sunday leads the week with ₹5,293 across 21 orders.",
      ),
      screen(
        "revenue-today-hourly",
        manager,
        "Inspect a single day",
        "Switching to Today breaks revenue down by hour. The flat line and empty totals show a day with no recorded sales.",
      ),
      screen(
        "orders-analytics",
        manager,
        "Find the busy hours",
        "The weekly view shows 74 completed orders. The tallest bar falls around 7 pm, which helps the manager plan kitchen coverage.",
      ),
      screen(
        "billings-and-payments",
        manager,
        "Reconcile payments",
        "Four cash payments total ₹1,419. Another 70 UPI payments bring in ₹16,691. Together they account for the full ₹18,110.",
      ),
      screen(
        "item-wise-performance",
        manager,
        "Compare menu items",
        "Creamy Ramen leads by revenue at ₹1,424. The table separates units sold from sales value, and the alert lists dishes with few orders.",
      ),
    ],
  },
  {
    name: "Sign-in & dashboard",
    steps: [
      screen(
        "login",
        admin,
        "Sign in to the back office",
        "An administrator enters their email and password and can choose to remember the workstation.",
      ),
      screen(
        "dashboard",
        admin,
        "Review the shift",
        "Today’s totals sit above the sales chart. Popular items cover the last seven days, and recent orders include the ₹225 dine-in sale.",
      ),
      screen(
        "orders-history",
        admin,
        "Open order history",
        "View order history brings up the searchable archive. Order #13 matches the first recent order on the dashboard.",
      ),
    ],
  },
  {
    name: "Store & permissions",
    steps: [
      screen(
        "store-and-charges",
        admin,
        "Configure the café",
        "The store profile sets the trading name and currency. Staff can enter a packaging charge at settlement when it applies.",
      ),
      screen(
        "staff-and-roles",
        admin,
        "Control editing access",
        "The administrator can review team members and permissions. In this configuration only Orders allows edits and deletions.",
      ),
      screen(
        "navigation-manager",
        admin,
        "Arrange the sidebar",
        "Administrators can reorder navigation groups, change visibility and organize the links under each group.",
      ),
    ],
  },
];
