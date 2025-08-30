import Post from './Post'
import { useState } from 'react'
import { useEffect } from 'react'

const API_URL = 'https://jsonplaceholder.typicode.com/posts'

function Posts() {
  const [posts, setPosts] = useState([])
  const [error, setError] = useState('')
  const [isloading, setIsloading] = useState(true)
  // useEffect(() => {
  //   fetch(API_URL)
  //     .then((response) => response.json())
  //     .then((json) => setPosts(json))
  //     .catch((err) => setError(err.message))
  //     .finally(() => setIsloading(false))
  // }, [])

  useEffect(() => {
    async function fetchData(params) {
      try {
        const res = await fetch(API_URL)
        const posts = await res.json()
        setPosts(posts)
      } catch (error) {
        setError(error.message)
      }
      setIsloading(false)
    }
    fetchData()
  }, [])

  if (error) {
    return <h1>Error: {error}</h1>
  }
  return (
    <div>
      <h1>Posts</h1>
      <hr />
      {isloading ? (
        <h1>Loading...</h1>
      ) : (
        posts.map((post) => <Post key={post.id} {...post} />)
      )}
    </div>
  )
}

export default Posts
