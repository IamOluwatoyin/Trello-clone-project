import Header from './assets/Components/Header/Header'
import Product from './assets/Components/Productivity/Productivity'
import TrelloFeatures from './assets/Components/Features'
import Hero from './assets/Components/Hero/Hero'
import TrelloAd from './assets/Components/Trello cards/TrelloAd'
import Footer from './assets/Components/Footer/Footer'
import './App.css'

function App() {    
  return (

   <>
          <Header />
           <div className="sub-header">
              <h4>Accelerate your teams' work with Atlassian Intelligence (AI) features 🤖 now available for all Premium and Enterprise! <a href="#Learn more">Learn more.</a> </h4>
          </div>
        
          
            <Hero />
            <Product />

            <TrelloFeatures />
            <TrelloAd />
            
            <section className='signup-container'>
              <h2>Get started with Trello today</h2>
            <div className="signup-Holder">
            <input placeholder="Email" className="signup-input"/>

            <button className="signup-Searchbutton">Sign-up it"s free!</button>

          </div>

          <p>
            <span>By entering my email, I acknowledge the <a href='#Atlassian Privacy Policy'>Atlassian Privacy Policy
             </a> 
            </span>
          </p>
          </section>
            < Footer />
          
            
   </>
  )
};

export default App;
