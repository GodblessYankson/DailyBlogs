import React, { useState } from 'react'
import useFetch from './useFetch'
import { useNavigate } from 'react-router-dom'

const Create = () => {
 /*  const currentTime = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })

  const currentDate = new Date().toLocaleDateString('en-CA', {
    
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
  }) */
  const [title, setTitle] =useState('')
  const [message, setMessage] =useState('')
  const [timestamp, setTimestamp] = useState('')
  const [date, setDate] = useState('')

 const navigate = useNavigate()
  const handleSend = (e) => {
    e.preventDefault()

    const blogs = {title, message, timestamp, date}
    console.log(blogs)

    fetch('http://localhost:8000/blogs', {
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
           <p className='font-bold text-2xl tracking-wider mb-4'>Add a blog</p>
         <form onSubmit={handleSend}> 
        <div className='flex flex-col space-y-1'>
          <label htmlFor="" className='text-xl font-semibold tracking-wider'>Title</label>
          <input type="text" placeholder='Title of to do' required onChange={(e) => setTitle(e.target.value)} autoFocus  className='border border-gray-400 outline-none focus:ring-2 focus:ring-red-300  p-3 rounded-xl focus:shadow-2xl '/>
        </div>
        <div className='flex flex-col space-y-1'>
          <label htmlFor="" className='text-xl font-semibold tracking-wider'>Add details</label>
          <textarea name="" id="" placeholder='Details of what your are to do' maxLength={200} required  onChange={(e) => setMessage(e.target.value)} className='border border-gray-400 outline-none focus:ring-2 focus:ring-red-400 focus:shadow-2xl h-30 p-3 '></textarea>
        </div>
        <div className='flex flex-col space-y-1'>
          <label htmlFor="" className='text-xl font-semibold tracking-wider'>Time</label>
          <input type="time" className='border border-gray-400 outline-none focus:ring-2 focus:ring-red-300  p-3 rounded-xl focus:shadow-2xl' required onChange={(e) => setTimestamp(e.target.value)} value={timestamp} />
        </div>
        <div className='flex flex-col space-y-1'>
          <label htmlFor="Day" className='text-xl font-semibold tracking-wider'>Day</label>
          <input type="date" className='border border-gray-400 outline-none focus:ring-2 focus:ring-red-300  p-3 rounded-xl focus:shadow-2xl' required value={date} onChange={(e) => setDate(e.target.value)}/>
        </div>
        <button type="submit">Send</button>
    </form>
       </div>
      
  )
}

export default Create
