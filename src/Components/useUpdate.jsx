import React, { useState } from 'react'

const useUpdate = () => {
    
    const [isloading, setIsloading] = useState(false)
    const [error, seterror] = useState('')
    const [blogs, setblogs] = useState('')

    const update = (url, updatedBlog) => {

        setIsloading(true)
        fetch(url, {
            method: 'PATCH',
            headers: {
                "Content-type":"application/json"
            },
            body: JSON.stringify(updatedBlog)
        })
        .then(res => {
            if(!res.ok){
                throw Error('Connection error')
            } 
                return res.json()
            
        })
        .then(data => {
            seterror(false)
            setIsloading(false)
            setblogs(data)
        })
        .catch(err => {
            setIsloading(false)
            seterror(err.message)
        })
    }
  return {isloading, error, update, blogs}
}

export default useUpdate
