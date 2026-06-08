import React from "react";

export default function DestructuringProps({ name, city, num }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p><strong>City:</strong> {city}</p>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Mobile:</strong> {mobile}</p>
      <p><strong>Address:</strong> {address}</p>
    </div>
  );
}