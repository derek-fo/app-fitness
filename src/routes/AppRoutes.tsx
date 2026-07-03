import { Routes, Route } from 'react-router';
import { LandingPage } from '../pages/LandingPage.tsx';

export function AppRoutes() {
    return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
    </Routes>
    );
}