import React, { createContext, useState } from 'react';

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [userName, setUserName] = useState('Reader');
  const [readingList, setReadingList] = useState([]);
  const [status, setStatus] = useState('idle'); // 'idle' | 'saving' | 'error'
  const [message, setMessage] = useState('');

  const addBook = (book) => {
    if (readingList.some((b) => b.id === book.id)) {
      setStatus('error');
      setMessage(`"${book.title}" is already on your list.`);
      return;
    }
    setStatus('saving');
    setMessage('');
    setTimeout(() => {
      setReadingList((prev) => [...prev, { ...book, finished: false }]);
      setStatus('idle');
    }, 1000);
  };

  const removeBook = (id) => {
    setReadingList((prev) => prev.filter((b) => b.id !== id));
  };

  const toggleFinished = (id) => {
    setReadingList((prev) =>
      prev.map((b) => (b.id === id ? { ...b, finished: !b.finished } : b))
    );
  };

  const updateName = (newName) => {
    if (!newName.trim()) {
      setStatus('error');
      setMessage('Name cannot be empty.');
      return;
    }
    setStatus('saving');
    setMessage('');
    setTimeout(() => {
      setUserName(newName.trim());
      setStatus('idle');
    }, 1000);
  };

  const clearError = () => {
    setStatus('idle');
    setMessage('');
  };

  return (
    <AppContext.Provider
      value={{
        userName,
        readingList,
        status,
        message,
        addBook,
        removeBook,
        toggleFinished,
        updateName,
        clearError,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}