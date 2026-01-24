import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ManagerRoute from './ManagerRoute';
import Dashboard from '../pages/Dashboard';
import NotFoundPage from '../pages/NotFoundPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ProfilePage from '../pages/ProfilePage';
import UsersPage from '../pages/UsersPage';
import UserDetailPage from '../pages/UserDetailPage';

const MainRoute: React.FC = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route element={<ManagerRoute/>}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/" element={<Dashboard />} />
                <Route path="/profile" element={<ProfilePage/>} />
                <Route path="/users" element={<UsersPage />} />
                <Route path="/users/:id" element={<UserDetailPage />} />
            </Route>

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    </BrowserRouter>
  )
}

MainRoute.propTypes = {}

export default MainRoute