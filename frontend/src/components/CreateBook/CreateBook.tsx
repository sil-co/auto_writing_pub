import axios, { AxiosResponse } from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaSpinner } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

import { useState, useEffect } from 'react';

import MarkdownEditor from '../Editor/MarkdownEditor';
import { API_ENDPOINTS } from "../../api/urls";
import * as BT from '../../types/BookTypes';
import { useGlobalState } from '../../context/GlobalStateProvider';

const CreateBook = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    if (!token) {
        navigate("/login?error=unauthorized");
        return;
    }

    let initData: BT.BookDataType = {
        title: "",
        author: "",
        genre: "",
        language: "en",
        isPublished: false,
    };

    const [newBook, setNewBook] = useState<BT.BookDataType>(initData);
    const [isMdTocOpen, setIsMdTocOpen] = useState<boolean>(false);
    const [isMdBodyOpen, setIsMdBodyOpen] = useState<boolean>(false);
    const [isMdUsageOpen, setIsMdUsageOpen] = useState<boolean>(false);
    const [isMdSummaryOpen, setIsMdSummaryOpen] = useState<boolean>(false);
    const [isDisabled, setIsDisabled] = useState(false);
    const { setSuccessMessage, setErrorMessage } = useGlobalState();
    const { t } = useTranslation();

    useEffect(() => {
        const handleBeforeUnload = (event: BeforeUnloadEvent) => {
            event.preventDefault();
            event.returnValue = 'Are you sure reload?';
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, []);

    const requiredCheck = (): BT.RequiredFieldType | '' => {
        const requiredFields: BT.RequiredFieldType[] = ['title', 'author', 'genre', 'language'];
        for (const field of requiredFields) {
            if (!newBook[field]) { return field; }
        }
        return '';
    };

    const extractCreateData = (): Partial<BT.BookDataType> => {
        const extractedData: Partial<BT.BookDataType> = {};

        Object.entries(newBook).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '' && !Number.isNaN(value)) {
                extractedData[key as keyof BT.BookDataType] = value;
            }
        });

        return extractedData;
    };

    const handleCreate = async (e: React.FormEvent) => {
        setIsDisabled(true);
        e.preventDefault();
        try {
            const field: BT.RequiredFieldType | '' = requiredCheck();
            if (field !== '') {
                setErrorMessage(`The "${field.charAt(0).toUpperCase() + field.slice(1)}" field is required.`);
                return;
            }

            const extractedData = extractCreateData();

            const confirmMessage = t('createConfirm');
            if (!window.confirm(confirmMessage)) { return; }

            const res: AxiosResponse<BT.BookDataType> = await axios.post<BT.BookDataType>(
                API_ENDPOINTS.postCreate(),
                extractedData,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setSuccessMessage(t('createSuccess', { title: res.data.title }));
            await setTime(1000, () => navigate('/books'));
        } catch (e) {
            setErrorMessage(t('createFailed'));
        } finally {
            setIsDisabled(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewBook((prevBook) => ({
            ...prevBook,
            [name]: value,
        }));
    };

    const toggleMdTocEditor = () => {
        if (!isMdTocOpen) {
            setIsMdTocOpen(true);
        } else {
            setIsMdTocOpen(false);
        }
    }

    const toggleMdBodyEditor = async () => {
        if (!isMdBodyOpen) {
            setIsMdBodyOpen(true);
        } else {
            setIsMdBodyOpen(false);
        }
    }

    const toggleMdUsageEditor = async () => {
        if (!isMdUsageOpen) {
            setIsMdUsageOpen(true);
        } else {
            setIsMdUsageOpen(false);
        }
    }

    const toggleMdSummaryEditor = () => {
        if (!isMdSummaryOpen) {
            setIsMdSummaryOpen(true);
        } else {
            setIsMdSummaryOpen(false);
        }
    }

    const handleContentsChange = (contentType: string, newContent: string) => {
        setNewBook((prev) => ({
            ...prev,
            [contentType]: newContent,
        }));
    };

    const setTime = async (time: number, callback?: () => void): Promise<void> => {
        return new Promise(resolve => {
            setTimeout(() => {
                if (callback) { callback(); }
                resolve();
            }, time)
        })
    }

    return (
        <div className="container flex justify-center w-full mx-auto p-4 mt-12">
            <div className="w-full bg-white shadow-md rounded-lg p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Create Page</h1>
                    <button
                        className="cursor-pointer bg-gray-300 text-gray-800 ml-2 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors text-sm font-medium"
                        onClick={() => navigate('/books')}
                    >
                        {t('back')}
                    </button>
                </div>
                <form onSubmit={handleCreate} className="space-y-4 w-full h-full">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                            {t('title')}
                        </label>
                        <input
                            id="title"
                            name="title"
                            placeholder="Title"
                            onChange={handleInputChange}
                            value={newBook.title}
                            className="w-full p-2 border border-gray-300 rounded"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
                            {t('author')}
                        </label>
                        <input
                            id="author"
                            name="author"
                            placeholder="Author"
                            onChange={handleInputChange}
                            value={newBook.author || ''}
                            className="w-full p-2 border border-gray-300 rounded"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="genre" className="block text-sm font-medium text-gray-700 mb-1">
                            {t('genre')}
                        </label>
                        <input
                            id="genre"
                            name="genre"
                            placeholder="Genre"
                            onChange={handleInputChange}
                            value={newBook.genre || ''}
                            className="w-full p-2 border border-gray-300 rounded"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="toc" className="block text-sm font-medium text-gray-700 mb-1">
                            {t('toc')}
                        </label>
                        <textarea
                            id="toc"
                            name="toc"
                            placeholder={t('toc')}
                            onChange={handleInputChange}
                            value={newBook.toc || ''}
                            className="hidden"
                        ></textarea>
                        <button
                            type="button"
                            onClick={toggleMdTocEditor}
                            className={`
                                cursor-pointer
                                flex items-center justify-center
                                w-48 px-4 py-2.5 text-sm font-medium text-black
                                rounded-lg transition-colors duration-200
                                bg-white border-2 border-cyan-500
                                ${isDisabled ? "opacity-60 cursor-not-allowed" : "hover:border-blue-500 hover:bg-blue-100"}
                            `}
                        >
                            {isDisabled ? (
                                <FaSpinner className="animate-spin" />
                            ) : (
                                t('openMDE')
                            )}
                        </button>
                    </div>
                    <div>
                        <label htmlFor="htmlBody" className="block text-sm font-medium text-gray-700 mb-1">
                            {t('body')}
                        </label>
                        <textarea
                            id="mdBody"
                            name="mdBody"
                            placeholder="mdBody"
                            onChange={handleInputChange}
                            value={newBook.mdBody || ''}
                            className="hidden"
                        ></textarea>
                        <button
                            type="button"
                            onClick={toggleMdBodyEditor}
                            className={`
                                cursor-pointer
                                flex items-center justify-center
                                w-48 px-4 py-2.5 text-sm font-medium text-black
                                rounded-lg transition-colors duration-200
                                bg-white border-2 border-cyan-500
                                ${isDisabled ? "opacity-60 cursor-not-allowed" : "hover:border-blue-500 hover:bg-blue-100"}
                            `}
                        >
                            {isDisabled ? (
                                <FaSpinner className="animate-spin" />
                            ) : (
                                t('openMDE')
                            )}
                        </button>
                        {/* <textarea
                            id="htmlBody"
                            name="htmlBody"
                            placeholder="HtmlBody"
                            onChange={handleInputChange}
                            value={newBook.htmlBody || ''}
                            className="hidden"
                        ></textarea>
                        <button
                            type="button"
                            onClick={toggleHtmlBodyEditor}
                            className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800"
                        >
                            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
                                Open Html Editor
                            </span>
                        </button> */}
                    </div>
                    <div>
                        <label htmlFor="htmlUsage" className="block text-sm font-medium text-gray-700 mb-1">
                            {t('usage')}
                        </label>
                        <textarea
                            id="mdUsage"
                            name="mdUsage"
                            placeholder="mdUsage"
                            onChange={handleInputChange}
                            value={newBook.mdUsage || ''}
                            className="hidden"
                        ></textarea>
                        <button
                            type="button"
                            onClick={toggleMdUsageEditor}
                            className={`
                                cursor-pointer
                                flex items-center justify-center
                                w-48 px-4 py-2.5 text-sm font-medium text-black
                                rounded-lg transition-colors duration-200
                                bg-white border-2 border-cyan-500
                                ${isDisabled ? "opacity-60 cursor-not-allowed" : "hover:border-blue-500 hover:bg-blue-100"}
                            `}
                        >
                            {isDisabled ? (
                                <FaSpinner className="animate-spin" />
                            ) : (
                                t('openMDE')
                            )}
                        </button>
                        {/* <textarea
                            id="htmlUsage"
                            name="htmlUsage"
                            placeholder="htmlUsage"
                            onChange={handleInputChange}
                            value={newBook.htmlUsage || ''}
                            className="hidden"
                        ></textarea>
                        <button
                            type="button"
                            onClick={toggleHtmlUsageEditor}
                            className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800"
                        >
                            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
                                Open Html Editor
                            </span>
                        </button> */}
                    </div>
                    <div>
                        {/* <label htmlFor="coverImageId" className="block text-sm font-medium text-gray-700 mb-1">
                            Cover
                        </label>
                        <input
                            id="coverImageId"
                            name="coverImageId"
                            placeholder="Cover"
                            onChange={handleInputChange}
                            value={newBook.coverImageId || ''}
                            className="w-full p-2 border border-gray-300 rounded"
                        /> */}
                    </div>
                    {/* <div>
                        <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1">
                            {t('language')}
                        </label>
                        <input
                            id="language"
                            name="language"
                            placeholder={t('language')}
                            onChange={handleInputChange}
                            value={newBook.language || ''}
                            className="w-full p-2 border border-gray-300 rounded"
                            required
                        />
                    </div> */}
                    <div>
                        <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1">
                            Language
                        </label>
                        <select
                            id="language"
                            name="language"
                            onChange={handleInputChange}
                            value={newBook.language || ''}
                            className="p-2 border border-gray-300 rounded w-48"
                            disabled={isDisabled}
                            required
                        >
                            <option value="">Select Language</option>
                            <option value="en">English</option>
                            <option value="zh">中文</option>
                            <option value="hi">हिन्दी</option>
                            <option value="es">Español</option>
                            <option value="ar">العربية</option>
                            <option value="bn">বাংলা</option>
                            <option value="fr">Français</option>
                            <option value="ru">Русский</option>
                            <option value="pt">Português</option>
                            <option value="ur">اردو</option>
                            <option value="id">Bahasa Indonesia</option>
                            <option value="de">Deutsch</option>
                            <option value="ja">日本語</option>
                            <option value="ko">한국어</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="summary" className="block text-sm font-medium text-gray-700 mb-1">
                            {t('summary')}
                        </label>
                        <textarea
                            id="summary"
                            name="summary"
                            placeholder={t('summary')}
                            onChange={handleInputChange}
                            value={newBook.summary || ''}
                            className="hidden"
                        ></textarea>
                        <button
                            type="button"
                            onClick={toggleMdSummaryEditor}
                            className={`
                                cursor-pointer
                                flex items-center justify-center
                                w-48 px-4 py-2.5 text-sm font-medium text-black
                                rounded-lg transition-colors duration-200
                                bg-white border-2 border-cyan-500
                                ${isDisabled ? "opacity-60 cursor-not-allowed" : "hover:border-blue-500 hover:bg-blue-100"}
                            `}
                        >
                            {isDisabled ? (
                                <FaSpinner className="animate-spin" />
                            ) : (
                                t('openMDE')
                            )}
                        </button>
                    </div>
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            name="isPublished"
                            className="mr-2"
                            checked={newBook.isPublished || false}
                            onChange={(e) => setNewBook((prev) => ({
                                ...prev,
                                isPublished: e.target.checked,
                            }))}
                        />
                        <label>{t('published')}</label>
                    </div>
                    <div>
                        <label htmlFor="kindle" className="block text-sm font-medium text-gray-700 mb-1">
                            Kindle URL
                        </label>
                        <input
                            id="kindle"
                            name="kindle"
                            placeholder="Kindle URL"
                            onChange={handleInputChange}
                            value={newBook.kindle || ''}
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    </div>
                    <button
                        type="submit"
                        className={`cursor-pointer text-white bg-gradient-to-r from-cyan-500 to-blue-500 
                             focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 
                            font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 min-w-[90px]
                            ${isDisabled ? '' : 'hover:bg-gradient-to-bl'}
                        `}
                        disabled={isDisabled}
                    >
                        {isDisabled ? (
                            <FaSpinner className="animate-spin inline-block" />
                        ) : (
                            t('create')
                        )}
                    </button>
                </form>
            </div>

            {isMdTocOpen && (
                <MarkdownEditor
                    bookData={newBook}
                    handleContentsChange={(contentType: string, newContent: string) => handleContentsChange(contentType, newContent)}
                    contentType={"toc"}
                    isOpen={isMdTocOpen}
                    editorTitle={`${t('toc')}`}
                    onClose={toggleMdTocEditor}
                />
            )}

            {isMdBodyOpen && (
                <MarkdownEditor
                    bookData={newBook}
                    handleContentsChange={(contentType: string, newContent: string) => handleContentsChange(contentType, newContent)}
                    contentType={"mdBody"}
                    isOpen={isMdBodyOpen}
                    editorTitle={`${t('body')}`}
                    onClose={toggleMdBodyEditor}
                />
            )}

            {/* {isHtmlBodyOpen && (
                <HtmlEditor
                    bookData={newBook}
                    handleContentsChange={(contentType: string, newContent: string) => handleContentsChange(contentType, newContent)}
                    contentType={"htmlBody"}
                    isOpen={isHtmlBodyOpen}
                    editorTitle={"HTML Editor" + ` - ${t('body')}`}
                    onClose={toggleHtmlBodyEditor}
                />
            )} */}

            {isMdUsageOpen && (
                <MarkdownEditor
                    bookData={newBook}
                    handleContentsChange={(contentType: string, newContent: string) => handleContentsChange(contentType, newContent)}
                    contentType={"mdUsage"}
                    isOpen={isMdUsageOpen}
                    editorTitle={`${t('usage')}`}
                    onClose={toggleMdUsageEditor}
                />
            )}

            {/* {isHtmlUsageOpen && (
                <HtmlEditor
                    bookData={newBook}
                    handleContentsChange={(contentType: string, newContent: string) => handleContentsChange(contentType, newContent)}
                    contentType={"htmlUsage"}
                    isOpen={isHtmlUsageOpen}
                    editorTitle={"HTML Editor" + ` - ${t('usage')}`}
                    onClose={toggleHtmlUsageEditor}
                />
            )} */}

            {isMdSummaryOpen && (
                <MarkdownEditor
                    bookData={newBook}
                    handleContentsChange={(contentType: string, newContent: string) => handleContentsChange(contentType, newContent)}
                    contentType={"summary"}
                    isOpen={isMdSummaryOpen}
                    editorTitle={`${t('summary')}`}
                    onClose={toggleMdSummaryEditor}
                />
            )}
        </div>
    );
};

export default CreateBook;
