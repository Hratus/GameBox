import React, { createContext, useState, useContext } from 'react';

import FeedbackModal from '../components/FeedBackModal/FeedbackModal'; 


export const FeedbackContext = createContext();


export const FeedbackProvider = ({ children }) => {
  const [feedback, setFeedback] = useState({
    isOpen: false,
    message: "",
    type: "", 
  });

  
  const showFeedback = (message, type) => {
    setFeedback({ isOpen: true, message, type });
  };

  
  const handleCloseFeedback = () => {
    setFeedback({ isOpen: false, message: "", type: "" });
  };

  return (
    <FeedbackContext.Provider value={{ showFeedback }}>
      {children}
      
     
      <FeedbackModal
        isOpen={feedback.isOpen}
        onClose={handleCloseFeedback}
        message={feedback.message}
        type={feedback.type}
      />
    </FeedbackContext.Provider>
  );
};


export const useFeedback = () => {
  return useContext(FeedbackContext);
};