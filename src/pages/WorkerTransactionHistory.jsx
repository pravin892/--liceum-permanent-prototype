import FeaturePage from "../components/FeaturePage.jsx";

const items = [
  {
    "id": "TXN-001",
    "title": "Contract Payment",
    "description": "Payment received · AI Customer Support Assistant",
    "subtitle": "Dec 12, 2026",
    "amount": "+$250.00",
    "status": "Completed"
  },
  {
    "id": "TXN-002",
    "title": "Withdrawal",
    "description": "Transfer to linked bank account",
    "subtitle": "Dec 08, 2026",
    "amount": "-$500.00",
    "status": "Completed"
  },
  {
    "id": "TXN-003",
    "title": "Contract Payment",
    "description": "Payment processing · E-commerce Website",
    "subtitle": "Dec 20, 2026",
    "amount": "+$350.00",
    "status": "Pending"
  }
];

export default function WorkerTransactionHistory(props) {
  return (
    <FeaturePage
      {...props}
      title="Transaction History"
      description="Review payments, withdrawals, and platform fees."
      items={items}
      tabs={["All", "Completed", "Pending"]}
    />
  );
}
