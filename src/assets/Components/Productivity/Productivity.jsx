import React from 'react';
import "./Productivity.css"

const Product = () =>{
  return (
    <div className="product-container">
      <main>
        <section className="product">
          <h1>Your productivity powerhouse</h1>
          <p>
            Stay organized and efficient with Inbox, Boards, and Planner. Every to-do, 
            idea, or responsibility—no matter how small—finds its place, keeping you at 
            the top of your game.
          </p>
        </section>

        <div className="features">
          <div className="featureCard">
            <h2>Inbox</h2>
            <p>When it's on your mind, it goes in your Inbox. Capture your to-dos from anywhere, anytime.</p>
          </div>
          
          <div className="featureCard">
            <h2>Boards</h2>
            <p>Your to-do list may be long, but it can be manageable! Keep tabs on everything from "to-dos to tackle" to "mission accomplished!"</p>
          </div>
          
          <div className="featureCard">
            <h2>Planner</h2>
            <p>Drag, drop, get it done. Snap your top tasks into your calendar and make time for what truly matters.</p>
          </div>
        </div>

        <section className="taskBoard">
          <h2>Personal Task Board</h2>
          
          <div className="boardColumns">
            <div className="column">
              <h3>To Do - Today</h3>
              <ul>
                <li>Prepare analysis of recent campaigns</li>
                <li>Create blitz board and write test instructions for project Ramler</li>
              </ul>
              <button className="addCardBtn">+ Add a card</button>
            </div>
            
            <div className="column">
              <h3>This week</h3>
              <ul>
                <li>Review designs for Project Everest</li>
                <li>Create an update...</li>
                <li>Run 20</li>
              </ul>
            </div>
            
            <div className="column">
              <h3>Read later</h3>
              <ul>
                <li>RFC: Card Actions | Jane is working marketing blog</li>
                <li>2</li>
                <li>Jim</li>
              </ul>
              <button className="addCardBtn">+ Add a card</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Product;