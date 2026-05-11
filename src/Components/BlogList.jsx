import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdOutlineDeleteOutline } from "react-icons/md";
import { IoAddOutline } from "react-icons/io5";
import useDelete from './useDelete';
import api from '../config'

const BlogList = ({blogs}) => {

  const [hoverDeleteId, sethoverDeleteId] = useState(null)
  const [hoverUpdateId, sethoverUpdateId] = useState(null)
  const {isloading, error, deleteItem}  = useDelete()
 
  const navigate = useNavigate()
  return (
    <div className='my-3 md:my-5'> 
      <div>
       {
        blogs.map((blog) => (
            <div key={blog.id} className='flex justify-between items-center border border-red-400 outline-none mb-3 p-2 rounded-xl hover:shadow-xl md:hover:transition-all ease-in-out  md:hover:scale-105'>
                    <Link to={`/blogdetails/${blog.id}`}>
                <div>
                   <p className='font-semibold text-xl capitalize tracking-wide'>{blog.title}</p>
                <div className='flex  justify-between items-center gap-2 md:gap-5'>
                  <p className='text-gray-600 font-medium '>Day: {blog.date}</p>
                  <p className='text-gray-600 font-medium '>Time: {blog.timestamp}</p>
                </div>
                <span className='hover:text-blue-800 font-semibold hover:underline'>click to read more</span>
                </div>
                </Link> 
                <div className='flex gap-3 relative '>

                  <div onMouseEnter={() => sethoverDeleteId(blog.id)} onMouseLeave={() => sethoverDeleteId(null)}>

                    <button onClick={() => deleteItem(`${api}/blogs/${blog.id}`)}>
                     <MdOutlineDeleteOutline className='text-4xl rounded-md border  font-bold hover:text-red-400' />   

                  </button>

                 {hoverDeleteId === blog.id && (<span className='absolute top-[90%] left-0 bg-black text-white p-2 rounded-md'>Delete</span>)}

                  </div>

                  <div onMouseEnter={() => sethoverUpdateId(blog.id)} onMouseLeave={() => sethoverUpdateId(null)}>
                    <Link to={`/edit/${blog.id}`}>
                       <IoAddOutline className='text-4xl rounded-md border  font-bold hover:text-red-400' onClick={() => (`${api}/blogs/${blog.id}`) } />
                    </Link>

                  {hoverUpdateId === blog.id && (<span className='absolute top-[90%] left-0 md:left-12 bg-black text-white p-2 rounded-md'>Update</span>)}

                  </div>
                  
                </div>
                 
            </div>
           
        ))
       }
      </div>
    </div>
  )
}

export default BlogList

