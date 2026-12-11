import React from 'react'

const card = (props) => {
  return (
    <div className='card'>
        <div className='img'><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6JYDbzIw_T5UDPTXKTjgvEnxMDo3Yrm4-kcXScqXwRg&s=10" alt="" /></div>
        <div><h2>{props.user}</h2></div>
        <div><p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p></div>
        <div className='btn'><button>click for more</button></div>
      
    </div>
  )
}

export default card
