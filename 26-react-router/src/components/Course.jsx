import { useParams, Link, useNavigate } from 'react-router-dom'
import cources from '../data/courses'
import { useEffect } from 'react'

const Course = () => {
  const params = useParams()
  const navigate = useNavigate()
  const cource = cources.find((cource) => cource.slug === params.slug)

  useEffect(() => {
    if (!cource) {
      navigate('..', { relative: 'path' })
    }
  }, [cource, navigate])
  return (
    <>
      <h1>{cource?.title}</h1>
      <h2>{cource?.slug}</h2>
      <h3>{cource?.id}</h3>
      <Link to=".." relative="path">
        All cources
      </Link>
    </>
  )
}

export default Course
