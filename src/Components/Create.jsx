import React, { useState } from 'react'
import useFetch from './useFetch'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../config'

const Create = () => {
 
  const [title, setTitle] =useState('')
  const [message, setMessage] =useState('')
  const [timestamp, setTimestamp] = useState('')
  const [date, setDate] = useState('')
  const [error, seterror] = useState(null)


 const navigate = useNavigate()
 const {id} = useParams()

  const handleSend = (e) => {
    e.preventDefault()

    const blogs = {title, message, timestamp, date}
    console.log(blogs)


    fetch(`${api}/blogs`, {
      method: 'POST',
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify(blogs)
    })
    .then(() => {
      console.log('New blog added')
      navigate('/')
    })
  }

  

  return (
      
       <div className='max-w-150 mx-auto border- border-red-400 outline-0 shadow-2xl rounded-2xl py-4 px-4  my-10'>
           <p className='font-bold text-2xl tracking-wider mb-4 text-center'>Add a blog</p>
         <form> 
        <div className='flex flex-col space-y-1'>
          <label htmlFor="" className='text-xl font-semibold tracking-wider'>Title</label>
          <input type="text" placeholder='Title of to do' required onChange={(e) => setTitle(e.target.value)} autoFocus  className='border border-gray-400 outline-none focus:ring-2 focus:ring-red-300  p-3 rounded-xl focus:shadow-2xl '/>
        </div>
        <div className='flex flex-col space-y-1'>
          <label htmlFor="" className='text-xl font-semibold tracking-wider'>Add details</label>
          <textarea name="" id="" placeholder='Details of what your are to do'  required  onChange={(e) => setMessage(e.target.value)} className='border border-gray-400 outline-none focus:ring-2 focus:ring-red-400 focus:shadow-2xl h-30 p-3 '></textarea>
        </div>
        <div className='flex flex-col space-y-1'>
          <label htmlFor="" className='text-xl font-semibold tracking-wider'>Time</label>
          <input type="time" className='border border-gray-400 outline-none focus:ring-2 focus:ring-red-300  p-3 rounded-xl focus:shadow-2xl' required onChange={(e) => setTimestamp(e.target.value)} value={timestamp} />
        </div>
        <div className='flex flex-col space-y-1'>
          <label htmlFor="Day" className='text-xl font-semibold tracking-wider'>Day</label>
          <input type="date" className='border border-gray-400 outline-none focus:ring-2 focus:ring-red-300  p-3 rounded-xl focus:shadow-2xl' required value={date} onChange={(e) => setDate(e.target.value)}/>
        </div>
       <div className='m-3' >
         <button type="submit" onClick={handleSend} className='block w-full bg-red-400 hover:bg-red-500 shadow-2xl text-2xl font-semibold text-white rounded-2xl'>Send</button>

       </div>
    </form>
       </div>
      
  )
}

export default Create
