import React, { useEffect, useState } from 'react'

const useFetch = (url) => {
  const [data, setdata] = useState(null)
  const [loading, setisloading] = useState(true)
  const [error, seterror] = useState(false)
 

  useEffect(() => {
    const controller = new AbortController()
     fetch(url, { signal: controller.signal })
  .then(res => {
    if(!res.ok) {
      throw Error('Connection error')
    }
    return res.json()
  })
  .then(data => {
    setdata(data)
    setisloading(false)
    seterror(false)
  })
  .catch(err => {
    if(err.name === 'controller') {
      console.log('Fetched Aborted')
    } else {
    seterror(err.message)
    setisloading(false)
    }
  })

  return () => controller.abort()

  }, [url])

  return {data, loading, error}
}

export default useFetch
