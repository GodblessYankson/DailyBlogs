import React from 'react'
import useUpdate from './useUpdate'
import { useParams } from 'react-router-dom'

const Editblogs = () => {
    const {id} = useParams()

    const {error, isloading, update } = useUpdate()

    const handleUpdate = () => {

        const updatedBlog = {
            title: "Updated React",
            body: "New body"
        }
        update(
            'http://localhost:8000/blogs/' + id,
            updatedBlog
        )
    }

  return (
    <div>
      
    </div>
  )
}

export default Editblogs
