function PostCard({ post, isEditing, isDeleting, onEdit, onDelete }) {
  return (
    <article className={`post-card${isEditing ? ' is-active' : ''}`}>
      <div className="post-card__meta">
        <span>#{post.id}</span>
        <span>User {post.userId}</span>
      </div>

      <div className="post-card__content">
        <h3>{post.title}</h3>
        <p>{post.body}</p>
      </div>

      <div className="post-card__actions">
        <button
          className="secondary-button"
          onClick={() => onEdit(post)}
          type="button"
        >
          Edit
        </button>
        <button
          className="danger-button"
          disabled={isDeleting}
          onClick={() => onDelete(post.id)}
          type="button"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </article>
  )
}

export default PostCard
