import React from 'react'
import style from "./card.module.css";

const Card = ({item}) => {
  const {image,place,price,isGuestFavourite,rating} = item
  return (
    <div className={style.card}>
        <div className={style.imagecontainer}>
             <img src={image} alt="" />
             <div className={style.cardNav}>
              <div className={style.leftcardnav}>
                {isGuestFavourite && <span>Guest favourite</span>}
               
              </div>
              <div className={style.rightcardnav}>
                <span><i class="ri-heart-3-fill"></i></span>
              </div>
             </div>
        </div>
        <div className={style.cardfooter}>
          <span>{place}</span>
          <div>
            <span>${price} for 2 nights.</span><span><i class="ri-star-s-fill"></i>{rating}</span>
          </div>
        </div>
    </div>
  )
}

export default Card