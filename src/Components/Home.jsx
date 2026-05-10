import BlogList from "./BlogList"
import useFetch from "./useFetch"

const Home = () => {
  const {data:blogs, loading, error} = useFetch('http://localhost:8000/blogs')
  console.log(error)
  return (
    <div >
       {loading && <p>Loading.....</p> }
       {error && <p>{error}</p>}
       {blogs && <BlogList blogs={blogs}/>}
     </div>
  )
}

export default Home
