import React from 'react'
import style from "./footersectionone.module.css";

const FooterSectionOne = () => {
  const links =  ["Popular","Arts & culture" ,"Beach","Mountains","Outdoors","Things to do"]
  return (
    <div className={style.footersectionone}>
         <h3>Inspiration for future gateways.</h3>
         <div className={style.navlinkcontainer}>
            {links.map((item,index)=><span key={index}>{item}</span>)}
         </div>
         <div className={style.divider}></div>
    </div>
  )
}

export default FooterSectionOne