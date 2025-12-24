import React from 'react'
import style from "./footer.module.css";
import FooterSectionOne from '../Footer section 1/FooterSectionOne';
import FooterSectionTwo from '../footer section 2/FooterSectionTwo';
import FooterSectionThree from '../Footer section 3/FooterSectionThree';
import FooterSectionFour from '../Footer section 4/FooterSectionFour';

const Footer = () => {
  return (
    <div className={style.footer}>
        <FooterSectionOne/>
        <FooterSectionTwo/>
        <FooterSectionThree/>
        <FooterSectionFour/>
    </div>
  )
}

export default Footer