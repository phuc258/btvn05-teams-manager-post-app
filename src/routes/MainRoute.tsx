import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import ManagerRoute from "./ManagerRoute";
import Dashboard from "../pages/Dashboard";
import NotFoundPage from "../pages/NotFoundPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProfilePage from "../pages/ProfilePage";
import ViewAllPost from "../components/posts/view_all_posts/ViewAllPost";
import UsersPage from "../pages/UserPage";
import UserDetailPage from "../pages/UserDetailPage";
import ViewDetailPost from "../components/posts/view_detail_post/ViewDetailPost";

const MainRoute: React.FC = () => {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors expand={false} />
      <Routes>
        <Route element={<ManagerRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/" element={<ViewAllPost />} />
          <Route path="/posts/:id/:slug" element={<ViewDetailPost />} />
          <Route path="/profile" element={<ProfilePage />} />
          {/* User routes */}
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
        </Route>

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

MainRoute.propTypes = {};

export default MainRoute;
