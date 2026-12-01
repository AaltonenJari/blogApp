import { useState } from 'react'
import { Button, TextField, Typography } from '@mui/material'
import { useBlogActions } from '../store'
import { useNotificationActions } from '../store'

const CommentAdditionForm = ({ blogId }) => {
  const [comment, setComment] = useState('')

  const { addBlogComment } = useBlogActions()
  const { setNotificationMessage, setNotificationStatus } = useNotificationActions(state => ({
    setNotificationMessage: state.setNotificationMessage,
    setNotificationStatus: state.setNotificationStatus
  }))

  const addComment = (event) => {
    event.preventDefault()
    addBlogComment({
      blogId,
      comment
    }).then((returnedBlog) => {
      const notificationMessage = `a new comment ${returnedBlog.comment} for ${returnedBlog.title} added`
      setNotificationMessage(notificationMessage)
      setNotificationStatus('ok')
      setTimeout(() => {
        setNotificationMessage(null)
        setNotificationStatus(null)
      }, 5000)
      setComment('')
    },
    (error) => {
      const notificationMessage = `${error.message}`
      setNotificationMessage(notificationMessage)
      setNotificationStatus('error')
      setTimeout(() => {
        setNotificationMessage(null)
        setNotificationStatus(null)
      }, 5000)
    })
  }

  return (
    <div>
      <Typography variant="h5" style={{ marginTop: 20, marginBottom: 10 }}>
          comments
      </Typography>
      <form onSubmit={addComment}>
        <div>
          <TextField
            label="add a comment"
            value={comment}
            onChange={event => setComment(event.target.value)}
            style={{ marginTop: 10 }}
          >
          </TextField>
          <Button type="submit" variant="contained" style={{ marginTop: 10, height: 54 }}>
            add comment
          </Button>
        </div>
      </form>
    </div>
  )
}

export default CommentAdditionForm