import Navbar from './components/navbar'
import Card from './components/card'
import { useEffect, useState } from 'react'
import axios from 'axios'
function App() {

  const [task, settask] = useState([]);

  const [index, setindex] = useState(1);

  const getdata = async()=>{
    const respond = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)

    settask(respond.data)
    

  }

  useEffect(() => {
    getdata()
  },[index])
    
  
  let dataprint = <h1 className='font-bold w-full h-screen flex justify-center items-center'>loading...</h1>

  if(task.length>0){
    dataprint = task.map(function(elem,idx){
      return <Card key={idx} name={elem.author} src={elem.download_url}/>
    })
  }

  return (
    <div className='bg-#111 w-full h-screen'>
      <Navbar />
      <div className='flex flex-wrap'>
        {dataprint}
      </div>

      <div className='flex gap-5 justify-center items-center'>

        <button 
        className='bg-gray-200 m-5 rounded-2xl w-20 h-auto font-semibold text-xl active:scale-95
        cursor-pointer'
         onClick={() =>{
          if(index > 1){
            setindex(index - 1)
            settask([])
          }
         }
        }
        >prev</button>

        <button 
        className='bg-gray-200  m-5 rounded-2xl w-20 h-auto font-semibold text-xl active:scale-95
        cursor-pointer'
          onClick={() =>{
            setindex(index => index + 1)
            settask([])
          }
          }
        >Next</button>

      </div>
    </div>
  )
}

export default App
