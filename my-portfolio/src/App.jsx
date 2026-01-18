
import './App.css'
import Skills from './skills-cards.jsx'

function App() {
  return(
    <div id='page'>
       <header id='header'>
      <div id='name'>Krishna Prasad</div>

      <ul id='header-links'>
        <li>Resume</li>
        <li>Projects</li>
        <li>Skills</li>
        <li id='cta'>Hire Me</li>
      </ul>
    </header>
    <section id='hero-section'>
      <button id='greetings'>
        Hello!
      </button>
      <h1 id='named'>I'm </h1>
      <h1 id='Name'>Krishna Prasad</h1>
      <h1>Electrical Engineeing Student</h1>
      <h1>and Frontend Developer</h1>
      <h2>I build clean, modern, responsive</h2>
      <h2>web experiences</h2>

      <div id='glass-switch'>
        <button id='switch-btn-active'>Resume</button>
        <button id='switch-btn'>Hire Me</button>
      </div>
    </section>

    <section id='skills-section'>
      <div id='division'>
        <div id='main-cards'>
        <h1>Skills</h1>
      </div>
      <div id='main-cards'>
        <Skills
      img="https://img.icons8.com/?size=100&id=23028&format=png&color=000000"
      name="HTML"
      />
      <Skills
      img="https://img.icons8.com/?size=100&id=38272&format=png&color=000000"
      name= "CSS"
      />

      <Skills
      img="https://img.icons8.com/?size=100&id=106036&format=png&color=000000"
      name= "JavaScript"
      />

       <Skills
      img="https://img.icons8.com/?size=100&id=35989&format=png&color=000000"
      name= "React"
      />
      </div>
      </div>
      
      
    <div id='main-cards'>
      <h1>Tools</h1>
    </div>
      <div id='main-cards'>
        <Skills
      img="https://img.icons8.com/?size=100&id=12599&format=png&color=000000"
      name= "Git & GitHub"
      />

      <Skills
      img="https://img.icons8.com/?size=100&id=YO3YqSaTOu5K&format=png&color=000000"
      name= "Vite"
      />

      <Skills
      img="https://img.icons8.com/?size=100&id=SNeRmWiOLnK7&format=png&color=000000"
      name= "VS code"
      />
      </div>
    </section>

    </div>

   
  )
}

export default App
