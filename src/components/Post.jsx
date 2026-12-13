// Post - presentational component, no state and no effects
function Post({ title, body }) {
  return (
    <article className="post">
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  )
}

export default Post
