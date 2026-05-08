import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdOutlineDeleteOutline } from "react-icons/md";
import { IoAddOutline } from "react-icons/io5";
import useDelete from './useDelete';


const BlogList = ({blogs}) => {
  const {isloading, error,deleteItem}  = useDelete()
  const navigate = useNavigate()
  return (
    <div className='my-5'>
      <div>
       {
        blogs.map((blog) => (
            <div key={blog.id} className='flex justify-between items-center border border-red-400 outline-none mb-3 p-2 rounded-xl hover:shadow-xl hover:transition-all ease-in-out  hover:scale-105'>
                    <Link to={`/blogdetails/${blog.id}`}>
                <div>
                   <p className='font-semibold text-xl capitalize tracking-wide'>{blog.title}</p>
                <div className='flex  justify-between items-center gap-5'>
                  <p className='text-gray-600 font-medium '>Day: {blog.date}</p>
                  <p className='text-gray-600 font-medium '>Time: {blog.timestamp}</p>
                </div>
                <span className='hover:text-blue-800 font-semibold hover:underline'>click to read more</span>
                </div>
                </Link> 
                <div className='flex gap-3'>
                  <button onClick={() => deleteItem(`http://localhost:8000/blogs/${blog.id}`)}>
                     <MdOutlineDeleteOutline className='text-4xl rounded-md border  font-bold hover:text-red-400' />

                  </button>
                
                  <Link to={'/create'}>
                       <IoAddOutline className='text-4xl rounded-md border  font-bold hover:text-red-400' onClick={() => navigate('/create')} />

                  </Link>
                </div>
                 
            </div>
           
        ))
       }
      </div>
    </div>
  )
}

export default BlogList
