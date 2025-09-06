// src/context/AlumniContext.jsx
import React, { createContext, useState, useContext } from 'react';
import { alumniData as initialAlumniData } from '../data/_alumni';
import { pendingAlumniData as initialPendingData } from '../data/_pendingAlumni';

// 1. Context banana
const AlumniContext = createContext();

// 2. Provider component banana
export const AlumniProvider = ({ children }) => {
  const [alumni, setAlumni] = useState(initialAlumniData);
  const [pendingAlumni, setPendingAlumni] = useState(initialPendingData);

  const approveAlumnus = (alumnusToApprove) => {
    // Pending list se hatao
    setPendingAlumni(prev => prev.filter(p => p.id !== alumnusToApprove.id));
    // Main alumni list mein add karo
    setAlumni(prev => [alumnusToApprove, ...prev]);
    console.log("Approved:", alumnusToApprove.name);
  };

  const rejectAlumnus = (alumnusToReject) => {
    // Sirf pending list se hatao
    setPendingAlumni(prev => prev.filter(p => p.id !== alumnusToReject.id));
    console.log("Rejected:", alumnusToReject.name);
  };

  const value = {
    alumni,
    pendingAlumni,
    approveAlumnus,
    rejectAlumnus,
  };

  return (
    <AlumniContext.Provider value={value}>
      {children}
    </AlumniContext.Provider>
  );
};

// 3. Ek custom hook banana taaki context use karna aasan ho
export const useAlumni = () => {
  return useContext(AlumniContext);
};