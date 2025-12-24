import React from 'react'
import style from "./nav.module.css";
import  airBnBicon from "../../assets/airbnb icon.png";
import homeIcon from "../../assets/home.png";
import experiencesIcon from "../../assets/parasuite.png";
import foodServices from "../../assets/food-service.png";

const Nav = () => {
  return (
    <div className={style.nav}>
         <div className={style.leftnav}>
          <img className={style.navIcon} src={airBnBicon} alt="" />
          <span className={style.navTitle}>airbnb</span>
         </div>
         <div className={style.middlenav}>
          <div className={style.middlenavContent}>
            <img src={homeIcon} alt="" />
            <span>Homes</span>
          </div>
          <div className={style.middlenavContent}>
            <img src={experiencesIcon} alt="" />
            <span>Experiences</span>
          </div>
          <div className={style.middlenavContent}>
            <img src={foodServices} alt="" />
            <span>Services</span>
          </div>
         </div>
         <div className={style.rightnav}>
          <span>Become a host</span>
          <span><i class="ri-global-line"></i></span>
          <span><i class="ri-menu-line"></i></span>
         </div>
    </div>
  )
}

export default Nav