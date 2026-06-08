import React from "react";
import Child from "./Child";
import "./App.css";

function App() {
  const user1 = {
    name: "Sriram",
    city: "Madurai",
    age: 23,
    mobile: "6382869862",
    address: "Madurai, Tamil Nadu",
  };

  const user2 = {
    name: "Zega",
    city: "Chennai",
    age: 24,
    mobile: "8438764326",
    address: "Chennai, Tamil Nadu",
  };

  const user3 = {
    name: "Arun",
    city: "Coimbatore",
    age: 22,
    mobile: "9876543210",
    address: "Coimbatore, Tamil Nadu",
  };

  const user4 = {
    name: "Vignesh",
    city: "Trichy",
    age: 25,
    mobile: "9876543211",
    address: "Trichy, Tamil Nadu",
  };

  const user5 = {
    name: "Karthik",
    city: "Salem",
    age: 23,
    mobile: "9876543212",
    address: "Salem, Tamil Nadu",
  };

  return (
    <div className="container">
      <Child {...user1} />
      <Child {...user2} />
      <Child {...user3} />
      <Child {...user4} />
      <Child {...user5} />
    </div>
  );
}

export default App;