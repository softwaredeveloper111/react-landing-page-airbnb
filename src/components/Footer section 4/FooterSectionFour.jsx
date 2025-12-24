import React from 'react'
import style from "./footersectionfour.module.css";

const FooterSectionFour = () => {

  return (
    <div className={style.footersectionfour}>
          <div className={style.divider}></div>
          <div className={style.navcontainer}>
            <div className={style.left}>
              <span>© 2025 Airbnb, Inc.</span>
              <span>·</span>
              <span>Privacy</span>
              <span>·</span>
              <span>Terms</span>
              <span>·</span>
              <span>Company details</span>
            </div>
            <div className={style.right}>
              <span><i class="ri-global-line"></i> <span>English (IN)</span></span>
              <span>₹ INR</span>
              <span><i class="ri-facebook-circle-fill"></i></span>
              <span><i class="ri-twitter-x-fill"></i></span>
              <span><i class="ri-instagram-line"></i></span>
            </div>
          </div>
    </div>
  )
}

export default FooterSectionFour