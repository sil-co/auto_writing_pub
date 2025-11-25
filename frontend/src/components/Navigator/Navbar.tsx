import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import axios from "axios";
import { API_ENDPOINTS } from "../../api/urls";

interface NavbarProps {
    changeLanguage: (languageCode: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ changeLanguage }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            axios.post(
                API_ENDPOINTS.postUserAuth(),
                {},
                { headers: { Authorization: `Bearer ${token}` } },
            ).then(() => {
                setIsLoggedIn(true);
            }).catch(e => {
                console.error(e);
            });
        }
    }, [isLoggedIn]);

    const languages = [
        { code: "en", label: "English" },
        { code: "ja", label: "日本語" },
        { code: "zh", label: "中文" },
        { code: "hi", label: "हिन्दी" },
        { code: "es", label: "Español" },
        { code: "bn", label: "বাংলা" },
        { code: "fr", label: "Français" },
        { code: "ru", label: "Русский" },
        { code: "pt", label: "Português" },
        { code: "id", label: "Bahasa Indonesia" },
        { code: "de", label: "Deutsch" },
        { code: "ko", label: "한국어" },
    ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    }

    return (
        <nav className="bg-gray-900 p-4 text-white shadow-lg fixed w-full top-0 z-20">
            <div className="container mx-auto flex w-full justify-between items-center">
                <div className="text-lg font-bold">
                    <Link to="/">Auto Writing</Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={`md:hidden md:mr-0 mr-2 absolute right-5 focus:outline-none transition-transform duration-300`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {/* Hamburger → X animation */}
                    <div className="relative w-6 h-6">
                        <span
                            className={`absolute h-0.5 w-full bg-white transition-all duration-300 
                        ${isOpen ? "top-3 rotate-45" : "top-1"}
                    `}
                        />
                        <span
                            className={`absolute h-0.5 w-full bg-white transition-all duration-300 
                        ${isOpen ? "opacity-0" : "top-3"}
                    `}
                        />
                        <span
                            className={`absolute h-0.5 w-full bg-white transition-all duration-300 
                        ${isOpen ? "top-3 -rotate-45" : "top-5"}
                    `}
                        />
                    </div>
                </button>

                {/* Navigation Links */}
                <ul className={`
                        md:flex md:space-x-6
                        absolute top-full left-0 w-full bg-gray-900 md:static md:w-auto
                        ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
                        md:max-h-none md:opacity-100
                        transition-all duration-300 overflow-hidden
                    `}
                >
                    <li className="cursor-pointer py-2 px-4 md:py-0 px-1 md:px-0">
                        <Link
                            to="/"
                            className="hover:text-gray-300 transition-colors duration-200"
                        >
                            {t('home')}
                        </Link>
                    </li>

                    {!isLoggedIn && (
                        <>
                            <li className="py-2 md:py-0 px-4 md:px-0">
                                <Link
                                    to="/register"
                                    className="cursor-pointer hover:text-gray-300 transition-colors duration-200"
                                >
                                    {t('register')}
                                </Link>
                            </li>
                            <li className="py-2 md:py-0 px-4 md:px-0">
                                <Link
                                    to="/login"
                                    className="cursor-pointer hover:text-gray-300 transition-colors duration-200"
                                >
                                    {t('login')}
                                </Link>
                            </li>
                        </>
                    )}

                    {/* IF user IS logged in → show logout */}
                    {isLoggedIn && (
                        <li className="py-2 md:py-0 px-4 md:px-0">
                            <button
                                onClick={handleLogout}
                                className="cursor-pointer hover:text-gray-300 duration-200"
                            >
                                {t('logout')}
                            </button>
                        </li>
                    )}

                    <li className="relative py-2 md:py-0 px-4 md:px-0">
                        {/* Language Dropdown */}
                        <button
                            onClick={() => setIsLangOpen(!isLangOpen)}
                            className="cursor-pointer hover:text-gray-300 transition-colors duration-200"
                        >
                            {t('language')}
                        </button>
                        {isLangOpen && (
                            <ul className="absolute right-0 mt-2 w-40 bg-gray-800 shadow-lg rounded-lg animate-fade-in">
                                {languages.map(({ code, label }) => (
                                    <li key={code}>
                                        <button
                                            onClick={() => {
                                                changeLanguage(code);
                                                setIsLangOpen(false);
                                            }}
                                            className="cursor-pointer block w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors duration-200"
                                        >
                                            {label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
