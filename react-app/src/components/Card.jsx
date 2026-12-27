import React from 'react'
import {useContext} from 'react'
import { dataContext } from '../context/usercontext.jsx'
import { Link } from 'react-router-dom'

const Card = (props) => {
  const name= useContext(dataContext)
    console.log(props.name)
  return (
 
    <>
   <div className='bg-amber-50 inline-block w-90 m-5 text-3xl text center text-black p-10 border-amber-500 border-9 rounded'>
    <img className="w-30 h-30 border-3 mb-9 -mt-2 rounded full" src={props.photo} alt="" />
    <h1 className='text-3xl font-bold'>{props.name} {name}</h1><br/>
    <h2 className='text-xl font-semibold text-amber-300'>{props.profession}</h2><br/>
    <p>{props.location}</p>
   </div>
<Link to='/About'>About</Link>
<a href="/Service">Service</a>
    </>
  )
}

export default Card