'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Status = "Available" | "Away" | "Busy" | "Offline";

interface StatusContextType {
    status: Status;
    setStatus: (status: Status) => void;
}

const StatusContext = createContext<StatusContextType | undefined>(undefined);

export const StatusProvider = ({ children }: { children: ReactNode }) => {
    const [status, setStatus] = useState<Status>("Busy");

    return (
        <StatusContext.Provider value={{ status, setStatus }}>
            {children}
        </StatusContext.Provider>
    );
};

export const useStatus = () => {
    const context = useContext(StatusContext);
    if (!context) {
        throw new Error('useStatus must be used within StatusProvider');
    }
    return context;
};