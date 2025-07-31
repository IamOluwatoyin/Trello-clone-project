import Button from "../Buttons/Button"
import "./Cards.css"

const card = [
  {
    id: "1",
    image:"https://images.ctfassets.net/rz1oowkt5gyp/gMfkjoA3yWYG3kat3qjpW/1935c0e535bc27c820c13c1a1e02b4ed/Integration.svg",
    title: "Integrations" ,
     description:"Connect the apps you are already using into your Trello workflow or add a Power-Up to fine-tune your specific needs.",
      buttonText: 'integration'
    

  },

   {
    id: "2",
    image:"https://images.ctfassets.net/rz1oowkt5gyp/7wxRW93hvb7858bMsK4LSs/336a6acc2c9a7a515a37bd895b98d4f6/Autodev.svg",
    title:'Butler Automation',
    description:'No-code automation is built into every Trello board. Focus on the work that matters most and let the robots do the rest.',
    buttonText: "Get to know automation"

  },

   {
    
    id: "3",
    image:"https://images.ctfassets.net/rz1oowkt5gyp/2QHMr8zhoP0jlvvXC8k2am/0f2a100621210cc76e0298bd07bbc0ca/Project_management.svg",
    title:'Card mirroring ',
    description:' View all your to-dos from multiple boards in one place. Mirror a card to keep track of work wherever you need it!',

  }

  
]

const Cards =({})=>{
return( 
      <div className="cards-section">

      {card.map((card,  index) => (

      
        <div className="cards">
          <div className="imageHolder">
            <img src={card.image} className="cards-image"/>
            </div>
            <h4>{card.title}</h4>
            
            <p className="cards-desc">{card.description}</p>

            <Button label={card.buttonText} styles={{background:"#FFF",  font:" 19.2 Charlie Text sans-serif", color: "red", width:"80%",border: "1px solid blue",}} ></Button>
            
  
            
        </div>
         ))}
       </div> )
 }

export default Cards;


