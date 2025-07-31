import "./Hero.css"
const Hero = () =>{
  return(
    <div className="hero-container">
      <div className="hero-wrapper">
        <div className="hero-content">
          <h1>Capture, organize, and tackle your to-dos from anywhere.</h1>

          <p>Escape the clutter and chaos—unleash your productivity with Trello.</p>

          <div className="hero-inputHolder">
            <input placeholder="Email" className="hero-input"/>

            <button className="hero-Searchbutton">Sign-up it"s free!</button>

          </div>

          <p>
            <span>By entering my email, I acknowledge the   Atlassian Privacy Policy

            </span>
          </p>

          <div className="hero-watchButton">
            <p>
              Watch video
            </p>
            <img alt="watch video now"/>
          </div>
        </div>
        
        <div className="hero-imageHolder"></div>
        <img src="/image/image.jpg"/>
      </div> 

    </div>
  )
}

export default Hero;

