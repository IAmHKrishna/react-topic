function PostEditor({
  formValues,
  isEditing,
  isSubmitting,
  onCancel,
  onChange,
  onSubmit,
}) {
  return (
    <section className="editor-panel">
      <div className="panel-heading">
        <p className="section-label">Editor</p>
        <h2>{isEditing ? 'Update selected post' : 'Create a new post'}</h2>
        <p>
          The form dispatches thunk actions, validates required fields, and keeps
          local editing state separate from the store.
        </p>
      </div>

      <form className="post-form" onSubmit={onSubmit}>
        <label className="field">
          <span>Title</span>
          <input
            maxLength={120}
            name="title"
            onChange={(event) =>
              onChange((current) => ({ ...current, title: event.target.value }))
            }
            placeholder="Write a concise title"
            type="text"
            value={formValues.title}
          />
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            name="body"
            onChange={(event) =>
              onChange((current) => ({ ...current, body: event.target.value }))
            }
            placeholder="Add the full post content"
            rows="8"
            value={formValues.body}
          />
        </label>

        <div className="form-actions">
          <button className="primary-button" disabled={isSubmitting} type="submit">
            {isSubmitting
              ? isEditing
                ? 'Saving...'
                : 'Creating...'
              : isEditing
                ? 'Update post'
                : 'Create post'}
          </button>

          {isEditing ? (
            <button className="ghost-button" onClick={onCancel} type="button">
              Cancel edit
            </button>
          ) : null}
        </div>
      </form>
    </section>
  )
}

export default PostEditor
