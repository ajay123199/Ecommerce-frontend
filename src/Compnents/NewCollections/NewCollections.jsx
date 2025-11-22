import React from 'react'
import './NewCollections.css'
import new_collections from "../../assets/Assets/new_collections";
import Pods from '../Pods/Pods'

const NewCollections = () => {
  return (
    <div className='new-collections'>
        <h1>NEW COLLECTIONS</h1>
        <hr />
        <div className="collections">
            {new_collections.map((item,index)=>{
                return<Pods
                key={index}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
                />
            })}

        </div>
    </div>
  )
}

export default NewCollections