import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useNavigate,
} from "react-router-dom";
import Layout from "./components/Layout";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Graph from "./pages/Graph";
import Planner from "./pages/Planner";
import Practice from "./pages/Practice";
import Progress from "./pages/Progress";
import Educator from "./pages/Educator";
import Preferences from "./pages/Preferences";
import "./index.css";

// Temporary front-end check. Replace with your real auth session.
const isLoggedIn = () => sessionStorage.getItem("loggedIn") === "yes";

function RequireAuth() {
  return isLoggedIn() ? <Outlet /> : <Navigate to="/login" replace />;
}

function Login() {
  const navigate = useNavigate();
  return (
    <AuthPage
      onSubmit={() => {
        sessionStorage.setItem("loggedIn", "yes");
        navigate("/", { replace: true });
      }}
    />
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<RequireAuth />}>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="graph" element={<Graph />} />
            <Route path="planner" element={<Planner />} />
            <Route path="practice" element={<Practice />} />
            <Route path="progress" element={<Progress />} />
            <Route path="educator" element={<Educator />} />
            <Route path="preferences" element={<Preferences />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
