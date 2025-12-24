import React from 'react'
import style from "./footersectionthree.module.css";
import { footerLinks } from "../../data.js";

const FooterSectionThree = () => {
  return (
    <div className={style.footersectionthree}>
        <div className={style.innercontainer}>
          
            
            {footerLinks.map((item,index)=>(
                  <div key={index} className={style.content}>
            <span>{item.title}</span>
            
            
             
            {item.items.map((item,index)=>(
               <span key={index}>{item}</span>
            ))}

          </div>
            ))}
          

        </div>
    </div>
  )
}

export default FooterSectionThree