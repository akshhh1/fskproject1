import React from 'react';

const ContactCard = ({ label, value, icon }) => {
  return (
    <div className="contact-card">
      <div className="contact-icon">{icon}</div>
      <h4>{label}</h4>
      <p>{value}</p>
    </div>
  );
};

export default ContactCard;
