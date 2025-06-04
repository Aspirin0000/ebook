import React, { createContext, useState, useEffect } from 'react';
import { fetchBookList } from '../service/books';

export const BooksContext = createContext();

export const BooksProvider = ({ children }) => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadBooks = async () => {
            try {
                setLoading(true);
                const data = await fetchBookList();
                setBooks(data.books || []);
            } catch (err) {
                setError(err.message);
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadBooks();
    }, []);

    return (
        <BooksContext.Provider value={{ books, loading, error }}>
            {children}
        </BooksContext.Provider>
    );
};