import React from 'react'
import style from "./hero.module.css";
import HeroContainer from "../heroContainer/HeroContainer";
const Hero = ({data}) => {
  // console.log(data)
  return (
    <div className={style.hero}>
         {data.map((item,index)=><HeroContainer key={index} item={item}/>)}
    </div>
  )
}

export default Hero