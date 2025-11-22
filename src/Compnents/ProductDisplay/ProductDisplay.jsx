import React from 'react'
import './ProductDisplay.css'

const ProductDisplay = () => {
  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
            <div className="productdisplay-img-list">
                <img src={Product.image} alt="" />
                <img src={Product.image} alt="" />
                <img src={Product.image} alt="" />
                <img src={Product.image} alt="" />
            </div>
            <div className="productdisplay-img">
                <img className='productdisplay-main-img' src={Product.image} alt="" />
            </div>

        </div>
        <div className="productdisplay-right">

        </div>

    </div>
  )
}

export default ProductDisplay