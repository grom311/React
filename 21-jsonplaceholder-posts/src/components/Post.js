import './Post.css'

function Post(props) {
  const { id, userId, title, body } = props
  return (
    <div className="post">
      <h1>
        Id:{id} Userid:{userId} {body}
      </h1>
    </div>
  )
}
export default Post
