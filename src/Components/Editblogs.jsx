import React from 'react'
import useUpdate from './useUpdate'
import { useParams } from 'react-router-dom'
import api from '../config'

const Editblogs = () => {
    const {id} = useParams()

    const {error, isloading, update } = useUpdate()

    const handleUpdate = () => {

        const updatedBlog = {
            title: "Updated React",
            body: "New body"
        }
        update(
            `${api}/blogs/` + id,
            updatedBlog
        )
    }

  return (
    <div>
      
    </div>
  )
}

export default Editblogs
