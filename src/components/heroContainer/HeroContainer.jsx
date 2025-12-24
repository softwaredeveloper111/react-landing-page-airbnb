import React from 'react'
import style from "./herocontainer.module.css";
import HeroHeader from '../Hero-header/HeroHeader';
import CardContainer from '../Card-container/CardContainer';
const HeroContainer = ({item}) => {
  // console.log(item)
  const { mainPlace,places} = item;
  return (
    
    <div className={style.herocontainer}>

      <HeroHeader place = {mainPlace}/>
      <CardContainer places = {places}/>

    </div>
  )
}

export default HeroContainer