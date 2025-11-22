import React from 'react'
import './Offers.css'
// import exclucive_image from './assets/Assets/exclucive_image.png'

const Offers = () => {
  return (
    <div className='offers'>
    <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offers for you</h1>
        <p>Only on best sellers products</p>
        <button>Check now</button>
    </div>  
    <div className="offers-right">
        <img src='https://thumbs.dreamstime.com/b/illustration-cute-girl-shopping-30044707.jpg' alt=''/>

    </div>

    </div>
  )
}

export default Offers