
import { useState } from "react";
import { readUser, saveUser } from "./features/auth/storage.js";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";

import Projects from "./pages/Projects.jsx";
import AccountSettings from "./pages/AccountSettings.jsx";
import WorkerAccountSettings from "./pages/WorkerAccountSettings.jsx";
import PostJob from "./pages/PostJob.jsx";

import MyJobPosts from "./pages/MyJobPosts.jsx";
import Offers from "./pages/Offers.jsx";
import SearchTalent from "./pages/SearchTalent.jsx";
import PastHires from "./pages/PastHires.jsx";
import SavedFreelancers from "./pages/SavedFreelancers.jsx";
import AllContracts from "./pages/AllContracts.jsx";
import AdminProjects from "./pages/AdminProjects.jsx";
import Charges from "./pages/Charges.jsx";
import Transactions from "./pages/Transactions.jsx";
import Inbox from "./pages/Inbox.jsx";

import WorkerProjects from "./pages/WorkerProjects.jsx";
import WorkerBids from "./pages/WorkerBids.jsx";
import WorkerActiveContracts from "./pages/WorkerActiveContracts.jsx";
import WorkerContractHistory from "./pages/WorkerContractHistory.jsx";
import WorkerFinancialSummary from "./pages/WorkerFinancialSummary.jsx";
import WorkerTransactionHistory from "./pages/WorkerTransactionHistory.jsx";

import PreviewRouter from "./PreviewRouter.jsx";

function App() {
  const previewMatch = window.location.pathname.match(
    /\/preview\/(BCM-\d+)\/?$/
  );

  if (previewMatch) {
    return <PreviewRouter ticketId={previewMatch[1]} />;
  }

  return <AuthenticatedApp />;
}

function AuthenticatedApp() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const enter = (newUser) => {
    setUser(newUser);
    saveUser(newUser);
    setPage("projects");
    setError("");
  };

  const logout = () => {
    setUser(null);
    setPage("login");
  };

  const navigate = (nextPage) => {
    setPage(nextPage);
  };

  const pageProps = {
    user,
    onNavigate: navigate,
    onLogout: logout,
  };

  const isWorker = user?.role === "Worker";

  // Worker dashboard pages
  const workerPages = {
    "account-settings": (
      <WorkerAccountSettings {...pageProps} />
    ),

    inbox: <Inbox {...pageProps} />,

    "worker-bids": <WorkerBids {...pageProps} />,

    "worker-active-contracts": (
      <WorkerActiveContracts {...pageProps} />
    ),

    "worker-contract-history": (
      <WorkerContractHistory {...pageProps} />
    ),

    "worker-financial-summary": (
      <WorkerFinancialSummary {...pageProps} />
    ),

    "worker-transaction-history": (
      <WorkerTransactionHistory {...pageProps} />
    ),
  };

  // Requester dashboard pages
  const requesterPages = {
    "account-settings": (
      <AccountSettings {...pageProps} />
    ),

    inbox: <Inbox {...pageProps} />,

    "post-job": <PostJob {...pageProps} />,
    "my-job-posts": <MyJobPosts {...pageProps} />,
    offers: <Offers {...pageProps} />,
    "search-talent": <SearchTalent {...pageProps} />,
    "past-hires": <PastHires {...pageProps} />,
    "saved-freelancers": <SavedFreelancers {...pageProps} />,
    "all-contracts": <AllContracts {...pageProps} />,
    "admin-projects": <AdminProjects {...pageProps} />,
    charges: <Charges {...pageProps} />,
    transactions: <Transactions {...pageProps} />,
  };

  // Worker dashboard home
  if (isWorker && page === "projects") {
    return <WorkerProjects {...pageProps} />;
  }

  // Requester dashboard home
  if (!isWorker && page === "projects") {
    return <Projects {...pageProps} />;
  }

  // Worker navigation
  if (isWorker && workerPages[page]) {
    return workerPages[page];
  }

  // Requester navigation
  if (!isWorker && requesterPages[page]) {
    return requesterPages[page];
  }

  if (page === "signup") {
    return (
      <Signup
        onSignup={enter}
        onLogin={() => {
          setPage("login");
          setError("");
        }}
        error={error}
        setError={setError}
      />
    );
  }

  if (page === "forgot") {
    return (
      <ForgotPassword
        onBack={() => setPage("login")}
        onSuccess={() => setPage("check-email")}
      />
    );
  }

  if (page === "check-email") {
    return (
      <ForgotPassword
        onBack={() => setPage("login")}
        showSuccess
      />
    );
  }

  return (
    <Login
      onLogin={(email, password) => {
        if (!email || !password) {
          setError("Enter email and password.");
          return;
        }

        const saved = readUser();
        const normalizedEmail = email.toLowerCase();

        const loggedInUser =
          saved?.email?.toLowerCase() === normalizedEmail
            ? saved
            : normalizedEmail === "worker@demo.com"
              ? {
                  first: "Worker",
                  last: "Account",
                  email,
                  role: "Worker",
                  country: "India",
                }
              : {
                  first: "Requester",
                  last: "Account",
                  email,
                  role: "Requester",
                };

        enter(loggedInUser);
      }}
      onDemoLogin={enter}
      onSignup={() => {
        setPage("signup");
        setError("");
      }}
      onForgot={() => {
        setPage("forgot");
        setError("");
      }}
      error={error}
    />
  );
}

export default App;
