import FeaturePage from "../components/FeaturePage.jsx";

const items = [
  {
    "id": "CON-001",
    "title": "AI Engineer",
    "description": "AI-Powered Customer Support Assistant",
    "subtitle": "Requester: Jordan Davis · Hourly",
    "amount": "$5.00/hr",
    "status": "Active",
    "tags": [
      "Started Sep 22, 2026",
      "7.00 hours"
    ]
  },
  {
    "id": "CON-002",
    "title": "Full Stack Developer",
    "description": "E-commerce Website Development",
    "subtitle": "Requester: Taylor Morgan · Hourly",
    "amount": "$25.00/hr",
    "status": "Paused",
    "tags": [
      "Started Oct 05, 2026"
    ]
  }
];

export default function WorkerActiveContracts(props) {
  return (
    <FeaturePage
      {...props}
      title="Active Contracts"
      description="View and manage your currently active work contracts."
      items={items}
      tabs={["All", "Active", "Paused"]}
    />
  );
}
