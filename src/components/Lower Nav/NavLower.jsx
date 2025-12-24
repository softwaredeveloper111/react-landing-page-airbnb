import React from 'react'
import style from "./navlower.module.css";

const NavLower = () => {
  return (
    <div className={style.lowernav}>
         <div className={style.section1}>
          <div className={style.section}>
            <span>Where</span>
            <span>Search Destination</span>
          </div>
         </div>


         <div className={style.section2}>
          <div className={style.divider}></div>
          <div className={style.section}>
            <span>When</span>
            <span>Add dates</span>
          </div>
         </div>



         <div className={style.section3}>
            <div className={style.divider}></div>
           
               <div className={style.sectionThree}>
                 <div className={style.section}>
                   <span>Who</span>
                   <span>Add guests</span>
                 </div>
                <span>
                   <i class="ri-search-line"></i>
                </span>
               </div>
            
         </div>
    </div>
  )
}

export default NavLower