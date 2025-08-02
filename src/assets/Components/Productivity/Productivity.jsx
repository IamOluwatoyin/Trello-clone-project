import React from 'react';
import "./Productivity.css"

const Product = () =>{
  return (
    <div className="product-container">
  {/* Content Section */}
  <main className="product-content">
    {/* Intro Section */}
    <section className="product">
      <div className='productholder'>
      <h3> Trello 101</h3>
      <h1>Your productivity powerhouse</h1>
      <p>
        Stay organized and efficient with Inbox, Boards, and Planner. Every to-do, 
        idea, or responsibility—no matter how small—finds its place, keeping you at 
        the top of your game.
      </p>
      </div>
    </section>
    <div className="features">
      <div className="featureCard">
        <h2 className='inbox-style'>Inbox</h2>
        <p>
          When it's on your mind, it goes in your Inbox. Capture your to-dos from anywhere, anytime.
        </p>
      </div>
      
      <div className="featureCard">
        <h2>Boards</h2>
        <p>
          Your to-do list may be long, but it can be manageable! Keep tabs on everything from "to-dos to tackle" to "mission accomplished!"
        </p>
      </div>
      
      <div className="featureCard">
        <h2>Planner</h2>
        <p>
          Drag, drop, get it done. Snap your top tasks into your calendar and make time for what truly matters.
        </p>
      </div>
    </div>
  </main>

  <div className="product-imageholder">
    <img src="/image/image2.jpg" alt="Product visual" />
  </div>
</div>

  );
}

export default Product;