import FeaturePage from "../components/FeaturePage.jsx";

const items = [
  {
    "id": "BID-104",
    "title": "AI Customer Support Assistant",
    "description": "Proposal submitted for an AI-powered support assistant.",
    "subtitle": "Requester: Jordan Davis",
    "amount": "$1,500",
    "status": "Submitted",
    "tags": [
      "Python",
      "LLM"
    ]
  },
  {
    "id": "BID-103",
    "title": "E-commerce Website Development",
    "description": "Full-stack development proposal.",
    "subtitle": "Requester: Taylor Morgan",
    "amount": "$2,000",
    "status": "Shortlisted",
    "tags": [
      "React",
      "Node.js"
    ]
  }
];

export default function WorkerBids(props) {
  return (
    <FeaturePage
      {...props}
      title="Bids"
      description="Track proposals submitted for available projects."
      items={items}
      tabs={["All", "Submitted", "Shortlisted", "Rejected"]}
    />
  );
}
