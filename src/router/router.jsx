// src/router/router.jsx
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import HomePage from '../pages/Home/HomePage';
import PlatformPage from '../pages/Platform/PlatformPage';
import SecurityPage from '../pages/Security/SecurityPage';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import AcademyPage from '../pages/Academy/AcademyPage';
import AboutPage from '../pages/About/AboutPage';
import ContactPage from '../pages/Contact/ContactPage';
import PrivacyPage from '../pages/Privacy/PrivacyPage';
import TermsPage from '../pages/Terms/TermsPage';
import NotFoundPage from '../pages/NotFound/NotFoundPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        errorElement: <NotFoundPage />,
        children: [
            { path: '/', element: <HomePage /> },
            { path: '/platform', element: <PlatformPage /> },
            { path: '/security', element: <SecurityPage /> },
            { path: '/dashboard', element: <DashboardPage /> },
            { path: '/academy', element: <AcademyPage /> },
            { path: '/about', element: <AboutPage /> },
            { path: '/contact', element: <ContactPage /> },
            { path: '/privacy', element: <PrivacyPage /> },
            { path: '/terms', element: <TermsPage /> },
            { path: '*', element: <NotFoundPage /> }
        ]
    }
]);
