import FeaturePage from "../components/FeaturePage.jsx";

const items = [
  {
    "id": "CON-004",
    "title": "Python Developer",
    "description": "Data Automation and Reporting",
    "subtitle": "Requester: Karan Mehta",
    "amount": "$900.00",
    "status": "Completed",
    "tags": [
      "Aug 01 – Nov 15, 2026"
    ]
  },
  {
    "id": "CON-005",
    "title": "Mobile App Developer",
    "description": "Cross-platform Mobile Application",
    "subtitle": "Requester: Neha Joshi",
    "amount": "$300.00",
    "status": "Terminated",
    "tags": [
      "Jul 15, 2026"
    ]
  }
];

export default function WorkerContractHistory(props) {
  return (
    <FeaturePage
      {...props}
      title="Contract History"
      description="Review your completed and ended contracts."
      items={items}
      tabs={["All", "Completed", "Terminated"]}
    />
  );
}
