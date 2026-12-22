import FeaturePage from "../components/FeaturePage.jsx";

const items = [
  {
    "id": "FIN-1",
    "title": "Total Earnings",
    "description": "Total earnings from completed and active contracts.",
    "amount": "$4,850.00",
    "status": "Updated Dec 21, 2026"
  },
  {
    "id": "FIN-2",
    "title": "Available Balance",
    "description": "Funds available for withdrawal.",
    "amount": "$1,250.00",
    "status": "Available"
  },
  {
    "id": "FIN-3",
    "title": "Pending Payments",
    "description": "Payments currently being processed.",
    "amount": "$350.00",
    "status": "Pending"
  }
];

export default function WorkerFinancialSummary(props) {
  return (
    <FeaturePage
      {...props}
      title="Financial Summary"
      description="Track your earnings, available balance, and withdrawals."
      items={items}
      tabs={["Overview"]}
    />
  );
}
