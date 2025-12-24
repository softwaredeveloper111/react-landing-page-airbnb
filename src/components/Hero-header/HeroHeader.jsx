import React from 'react'
import style from "./heroheader.module.css";

const HeroHeader = ({place}) => {
  console.log(place)
  return (
    <div className={style.heroHeader}>
         <div className={style.leftHeroHeader}>
            <h3>{place}</h3>
            <span><i class="ri-arrow-right-long-line"></i></span>
         </div>
         <div className={style.rightHeroHeader}>
          <span><i class="ri-arrow-left-s-line"></i></span>
          <span><i class="ri-arrow-right-s-line"></i></span>
         </div>
    </div>
  )
}

export default HeroHeader