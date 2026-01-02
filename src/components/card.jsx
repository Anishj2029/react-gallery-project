import React from 'react'

function card(props) {
  return (
    <div className='flex flex-col text-white m-10 p-5 rounded-2xl w-60 h-70 bg-gray-900'>
      <img  className='rounded-2xl overflow-auto h-50 w-80' src={props.src} alt="" />
      <h2 className='font-semibold text-lg'>{props.name}</h2>
    </div>
  )
}

export default card
