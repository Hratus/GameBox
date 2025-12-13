import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import GamePage from "./pages/login/login";

import UserProfilePage from "./pages/user/user";
import JalaGameboxHome from "./pages/homepage/jalaHomePage";
import { AuthProvider } from "./context/auth";
import { PrivateRoute } from "./privateRoute";
import { FeedbackProvider } from "./context/FeedbackContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <FeedbackProvider>
          <Routes>
            <Route path="/game/:id" element={<GamePage />} />
            <Route
              path="/user"
              element={
                <PrivateRoute>
                  {" "}
                  <UserProfilePage />
                </PrivateRoute>
              }
            />
            <Route path="/" element={<JalaGameboxHome />} />
          </Routes>
        </FeedbackProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
