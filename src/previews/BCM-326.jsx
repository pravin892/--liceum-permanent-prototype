import Charges from "../pages/Charges.jsx";

export default function BCM326Preview() {
  return (
    <Charges
      user={{
        first: "Requester",
        last: "Account",
        email: "requester@demo.com",
        role: "Requester",
      }}
      onNavigate={() => {}}
      onLogout={() => {}}
    />
  );
}
