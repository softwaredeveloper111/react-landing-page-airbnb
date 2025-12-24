import React from "react";
import style from "./footersectiontwo.module.css";
import { rentalLocations } from "../../data.js";

const FooterSectionTwo = () => {
  console.log(rentalLocations);
  return (
    <div className={style.FooterSectionTwo}>
      {rentalLocations.map((item, index) => (
        <div key={index} className={style.container}>
         
          
          {item.group.map((item,index)=>(
                <div key={index} className={style.content}>
                 <span>{item.city} </span>
                 <span>{item.rentalType}</span>
                 </div>
          ))}
         
        </div>
      ))}
    </div>
  );
};

export default FooterSectionTwo;
