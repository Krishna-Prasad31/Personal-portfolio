import './skills-cards.css'

function Skills({img, name}) {
  return(
    <section id='card'>
      <img id='img' src={img} alt="" />
      <h2>{name}</h2>
    </section>
  )
}

export default Skills