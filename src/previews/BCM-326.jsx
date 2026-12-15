

import Charges from "../pages/Charges.jsx";

export default function BCM326Preview() {
  return (
    <Charges
      user={{
        first: "Liceum",
        last: "Preview",
        email: "preview@liceum.ai",
        role: "Requester",
      }}
      onNavigate={() => {}}
      onLogout={() => {}}
    />
  );
}
