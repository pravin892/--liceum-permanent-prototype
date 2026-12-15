
import FeaturePage from "../components/FeaturePage.jsx";
import { navigationPages } from "../data/navigationPages.js";

export default function Transactions(props) {
  return (
    <FeaturePage
      {...props}
      title="Transactions"
      description="Track all your payments and transactions."
      items={navigationPages.transactions}
      tabs={["All", "Completed", "Pending", "Failed"]}
    />
  );
}
