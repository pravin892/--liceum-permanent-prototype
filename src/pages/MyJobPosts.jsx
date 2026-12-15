
import FeaturePage from "../components/FeaturePage.jsx";
import { navigationPages } from "../data/navigationPages.js";

export default function MyJobPosts(props) {
  return (
    <FeaturePage
      {...props}
      title="My Job Posts"
      description="View and manage your posted jobs."
      items={navigationPages.myJobPosts}
      actionLabel="Post a Job"
      onAction={() => alert("Post a Job flow coming soon")}
      tabs={["All", "Open", "Closed"]}
    />
  );
}
