const APP = {
  serviceName: "Finance Tracker",

  // FIND: choose an expense from the list.
  listTitle: "My expenses",
  listHint: "Choose an expense to check its details and add it to your spending record.",
  emptyList: "You have no expenses to review.",

  // CHECK: review the amount and purchase details.
  labelWhen: "Date",
  labelWhere: "Amount",
  labelDetail: "Paid to",
  labelPayment: "Payment method",
  actionButton: "Record this expense",
  alreadyDone: "Expense already recorded",

  // ACT: confirm the expense and optionally choose a category.
  confirmQuestion: "Record this expense?",
  reasonQuestion: "Spending category",
  reasons: ["Food and drink", "Transport", "Study", "Other"],
  confirmYes: "Yes, record expense",
  confirmNo: "Back to my expenses",

  // CONFIRM: show that the expense was recorded.
  doneMessage: "Expense recorded",
  saveError: "This browser could not save your expense. Allow local storage and try again.",
  nextSteps: [
    "Your expense was saved in this browser.",
    "Open My expenses to see it marked as Recorded.",
    "You can return to the list to record another expense."
  ],

  statusOpen: "To record",
  statusDone: "Recorded",
  helpTitle: "Help with recording expenses",
  helpText: "Match the date, amount and payment method to your receipt or banking app. Choose a spending category if you want to remember what the expense was for. A Recorded badge means the expense is already saved."
};

const ITEMS = [
  {
    id: "e1",
    title: "Lunch on campus",
    when: "Mon 30 Nov 2026",
    where: "£5.80",
    detail: "Campus café",
    payment: "Debit card"
  },
  {
    id: "e2",
    title: "Train to university",
    when: "Tue 1 Dec 2026",
    where: "£3.60",
    detail: "National Rail",
    payment: "Contactless"
  },
  {
    id: "e3",
    title: "Notebook and pens",
    when: "Tue 1 Dec 2026",
    where: "£4.25",
    detail: "Campus shop",
    payment: "Cash"
  }
];
