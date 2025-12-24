import React from 'react'
import style from "./cardcontainer.module.css";
import Card from '../card/Card';

const CardContainer = ({places}) => {

  return (
    <div className={style.cardcontainer}>
        {places.map((item,index)=>   <Card key={index} item={item}/>)}
     
    </div>
  )
}

export default CardContainer