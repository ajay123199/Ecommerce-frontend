import React from 'react';
import './Popular.css';
import Pods from '../Pods/Pods';
import data_product from '../../assets/Assets/data';

const Popular = () => {
  return (
    <div className='popular'>
      <h1>POPULAR WOMEN</h1>
      <hr />
      <div className="popular-item">
        {data_product.map((item, index) => (
          <Pods
            key={index}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
    </div>
  );
};

export default Popular;
