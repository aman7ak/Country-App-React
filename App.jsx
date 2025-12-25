import Header from "./components/Header";
import { Outlet } from "react-router";

import "./App.css";
import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <Header />
      <Outlet />
    </ThemeProvider>
  );
}
