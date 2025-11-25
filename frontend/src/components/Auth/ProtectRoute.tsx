import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

import { API_ENDPOINTS } from '../../api/urls';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        const token = localStorage.getItem('token');

        if (!token) {
            navigate("/login?error=unauthorized");
            return;
        }

        axios.post(
            API_ENDPOINTS.postUserAuth(),
            {},
            {
                headers: { Authorization: `Bearer ${token}` },
            }
        ).then(() => {
            setIsAuthenticated(true);
        }).catch(() => {
            localStorage.removeItem('token');
            navigate('/login');
        });
    }, [navigate]);

    if (!isAuthenticated) {
        return <p>{t('loading')}...</p>; 
    }

    return <>{children}</>;
};

export default ProtectedRoute;
