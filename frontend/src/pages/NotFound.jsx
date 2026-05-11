import React from 'react'
import {useNavigate} from "react-router-dom"

const NotFound = () => {
  const navigate = useNavigate()
  return (
    <div className='flex items-center justify-around min-h-screen'> 
    <div className='bg-white w-full max-w-md p-2 rounded-2xl text-center'>
      <p>Page You Are Looking For Is Not Found.</p>
      <button onClick={() => navigate("/cars")} className='m-6 bg-blue-800 rounded-xl p-2 transition-colors duration-300 hover:bg-blue-900'>Go Back</button>
      </div>
    </div>
  )
}

export default NotFound