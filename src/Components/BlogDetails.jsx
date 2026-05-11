import React from 'react'
import { useParams, useNavigate} from 'react-router-dom'
import useFetch from './useFetch'
import api from '../config'

const BlogDetails = () => {

    const navigate = useNavigate()

    const handleDelete = (e) => {
        fetch(`${api}/blogs/` + id, {
            method: 'DELETE'
            })
            .then(() => {
                navigate('/')
            })         
    }
    
    const {id} = useParams()

    const {data:blogs, loading, error} = useFetch(`${api}/blogs/` + id)

  return (
    <div>
        {loading && <p>Loading.....</p> }
        {error && <p>{error}</p>}
        {blogs && 
        (
            <div>
                <p>{blogs.title}</p>
                <p>{blogs.message}</p>
                <p>{blogs.timestamp}</p>
                <p>{blogs.date}</p>
                <button onClick={handleDelete}>Delete</button>
              {loading && <button onClick={handleDelete}>Deleting</button>}
            </div>
        )} 
    </div>
  )
}

export default BlogDetails
