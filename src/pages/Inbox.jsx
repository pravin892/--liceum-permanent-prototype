
import FeaturePage from "../components/FeaturePage.jsx";
import { navigationPages } from "../data/navigationPages.js";

export default function Inbox(props) {
  return (
    <FeaturePage
      {...props}
      title="Inbox"
      description="Manage conversations with your freelancers."
      items={navigationPages.inbox}
      tabs={["All", "Unread", "Read"]}
    />
  );
}
