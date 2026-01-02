import React from 'react'

function navbar() {
  return (
    <div className='flex justify-between items-center py-4 px-15 bg-gray-200 '>
        <div>
            <img className='w-30 h-auto overfit rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuyK9oaIYnSWqW3waOIj14bUudBZ_8KoWIlw&s" alt="" />
        </div>
        <button className='bg-white h-auto rounded-2xl font-semibold p-4 px-15 text-lg active:scale-95 cursor-pointer'>Nothing happes</button>
      
    </div>
  )
}

export default navbar
