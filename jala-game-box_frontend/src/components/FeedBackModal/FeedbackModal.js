
import React from 'react';
import './feedbackModal.css';

const FeedbackModal = ({ isOpen, onClose, message, type }) => {
  if (!isOpen) return null;

 
  const modalClass = `feedback-modal ${type}`;
  const title = type === 'success' ? 'Sucesso!' : 'Erro!';
  const icon = type === 'success' ? '✅' : '❌'; 

  
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    
    <div className="overlay" onClick={onClose} style={{ display: "flex" }}>
      <div className={modalClass} onClick={handleModalClick}>
        <div className="modal-header">
          <h2>{icon} {title}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-content">
          <p>{message}</p>
        </div>
        <div className="modal-footer">
          <button className="close-button" onClick={onClose}>Fechar</button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;