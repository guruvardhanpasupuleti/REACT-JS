import React from 'react';
import './Hero.css'
import swiggy from '../images/swiggy.webp';
import kfc from '../images/kfc_png.webp';
import zomato from '../images/zomato.webp'
const Hero = () => {

  return (
    <div className="hero">
        <div className="left">
            <span className='title'>TASTE THE BEST KFC CHICKEN</span>
            <p>
          Hand-breaded in our kitchens using Colonel Sanders’ secret blend of
          11 herbs and spices. Crispy on the outside, juicy on the inside, and
          served piping hot.
        </p>
        <button>Order NOW</button>
        <button>KFC CHICKEN</button>
        <div className="social-images">
            <img src={kfc} alt="" />
            <img src={swiggy} alt="" />
            <img src={zomato} alt="" />
        </div>

        </div>
        <div className="right">

        </div>
    </div>
  )
}

export default Hero