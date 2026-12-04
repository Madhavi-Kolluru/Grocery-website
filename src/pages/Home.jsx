
import React from "react";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to Grocery Website!</h1>
      <h2>Hello, Team Members</h2>
      <p>
        Welcome to our project. Let's work together and build
        something amazing!
      </p>

      <div className="home-card">
        <h3>Our Project</h3>
        <p>Online Grocery Shopping Website</p>
        <span>Let's get started</span>
      </div>
    </div>
  );
}

export default Home;
