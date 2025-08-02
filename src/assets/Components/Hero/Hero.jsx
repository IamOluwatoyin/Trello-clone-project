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
             <a href="#Watch video" className="watch-link">Watch video  
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 16 16"><path fill="blue" fill-rule="evenodd" d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m4.5-8l-7-4v8z" clip-rule="evenodd"/></svg>
           </a> 
          </div>
        </div>
        
        <div className="hero-video">
          <video data-testid="ui-video" muted="" class="Video__ResponsiveVideo-sc-8pffl7-0 kUOkVw"><source src="//videos.ctfassets.net/rz1oowkt5gyp/4AJBdHGUKUIDo7Po3f2kWJ/3923727607407f50f70ccf34ab3e9d90/updatedhero-mobile-final.mp4" type="video/mp4"/>Hero</video>
         </div>
      </div> 

    </div>
  )
}

export default Hero;

