import React from 'react';
import './Features.css'

const features = [
  {
    title: 'Integrations',
    description:
      'Connect the apps you are already using into your Trello workflow or add a Power-Up to fine-tune your specific needs.',
    buttonText: 'Browse Integrations',
    icon: "https://images.ctfassets.net/rz1oowkt5gyp/gMfkjoA3yWYG3kat3qjpW/1935c0e535bc27c820c13c1a1e02b4ed/Integration.svg",
  },
  {
    title: 'Butler Automation',
    description:
      'No-code automation is built into every Trello board. Focus on the work that matters most and let the robots do the rest.',
    buttonText: 'Get to know Automation',
    icon: "https://images.ctfassets.net/rz1oowkt5gyp/7wxRW93hvb7858bMsK4LSs/336a6acc2c9a7a515a37bd895b98d4f6/Autodev.svg",
  },
  {
    title: 'Card mirroring',
    description:
      'View all your to-dos from multiple boards in one place. Mirror a card to keep track of work wherever you need it it!',
    buttonText: 'Compare plans',
    icon: "https://images.ctfassets.net/rz1oowkt5gyp/2QHMr8zhoP0jlvvXC8k2am/0f2a100621210cc76e0298bd07bbc0ca/Project_management.svg",
  },
];

const TrelloFeatures = () => {
  return (
    <div className="trello-container">
    <section className="trello-section">
      <h5 className="trello-subheading">WORK SMARTER</h5>
      <h2 className="trello-heading">Do more with Trello</h2>
      <p className="trello-description">
        Customize the way you organize with easy integrations, automation, and mirroring of your to-dos across multiple locations.
      </p>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <img src={feature.icon} className="feature-icon"/>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <button>{feature.buttonText}</button>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
};

export default TrelloFeatures;