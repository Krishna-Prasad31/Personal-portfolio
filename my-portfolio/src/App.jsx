
import './App.css'

function App() {
  return(
    <div id='page'>
       <header id='header'>
      <div id='name'>Krishna Prasad</div>

      <ul id='header-links'>
        <li>About</li>
        <li>Projects</li>
        <li>Skills</li>
        <li id='cta'>Hire Me</li>
      </ul>
    </header>
    <section id='hero-section'>
      <button id='greetings'>
        Hello!
      </button>
      <h1>I'm Krishna</h1>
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
      <div id='skill-1'>
        <h1>HTML + CSS</h1>
      </div>
    </section>

    </div>

   
  )
}

export default App
