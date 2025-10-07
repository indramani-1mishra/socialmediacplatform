import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy imports (components will load only when visited)

const Login = lazy(() => import('../components/outh/login/Login'));
const Signup = lazy(() => import('../components/outh/sighnup/Signup'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Suspense>
  );
}
