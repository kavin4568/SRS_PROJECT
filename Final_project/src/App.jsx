import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const History = lazy(() => import("./pages/History"));
const Employees = lazy(() => import("./pages/Employees"));
const Admin = lazy(() => import("./pages/Admin"));
const NavBar = lazy(() => import("./components/NavBar"));

function MainLayout() {
  return (
    <>
      <NavBar />
      <Outlet />
    </>
  );
}

function RequireAuth({ children }) {
  const auth = sessionStorage.getItem("auth");
  return auth === "1" ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div style={{padding:20,textAlign:'center'}}>Loading...</div>}>
      <Routes>
        <Route
          path="/"
          element={
            sessionStorage.getItem("auth") === "1" ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Home />
            )
          }
        />
        <Route path="/login" element={<Login />} />

        <Route
          element={
            <RequireAuth>
              <MainLayout />
            </RequireAuth>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/history" element={<History />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
