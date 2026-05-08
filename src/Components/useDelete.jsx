import React, { useState } from 'react'

const useDelete = () => {
  const [isloading, setisLoading] = useState(false)
  const [error, setError] = useState(null)

    const deleteItem = (url) => {
      setisLoading(true)
      fetch(url, {
        method: 'DELETE'
      })
      .then(() => {
        console.log('Deleted successfully')
        setisLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setisLoading(false)
      })
    }
    return {isloading, error, deleteItem}

}

export default useDelete
