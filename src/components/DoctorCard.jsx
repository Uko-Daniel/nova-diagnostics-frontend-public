// components/ServiceCard.js
import React from "react";
import "../styles/doctorcard.css";


const DoctorCard = ({ name, portrait, specialty, description}) => {
  return (
  <div className="doctorcard">
    <div className="profile">
      <img className="w-16 h-16 mb-4 rounded-full object-cover" src={portrait || "../assets/doctor1.png"} alt="profile"></img>
      <div>
        <span className="name">{name || "Dr. Amelia Thornton, MD"}</span> 
        <span className="specialty">{specialty || "Neurologist"}</span>
      </div>
    </div>
    <p className="info">
      {description || "Dr. Thorton speacializes in advanced neuroimaging and is renowned for her piorneering work in stroke prevention and treatment. She emphasizes a patient-centered approach, blending cutting-edge treatments with compassionate care."}
    </p>
    <button>Learn More &rarr;</button>
  </div>
  );
};
export default DoctorCard;