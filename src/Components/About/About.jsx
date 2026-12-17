import React from 'react'
import'./About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="" className='about-img'/>
        <img src={play_icon} alt="" className='play-icon'/>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corrupti quos nihil at exercitationem omnis eum maiores quisquam laborum impedit dignissimos natus reiciendis minus voluptate minima, inventore eos quo. Nesciunt, aliquam.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates unde reiciendis natus, dolorem, ex voluptate necessitatibus aliquam possimus officia, quidem culpa quam. Consectetur, accusamus tenetur quod rem placeat dolorem quae!</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga sit recusandae possimus exercitationem deserunt ullam quibusdam aliquid voluptates cumque libero, praesentium dolores ex, ipsum incidunt expedita! Quam eveniet ipsam dolore?</p>
      </div>
    </div>
  )
}

export default About
