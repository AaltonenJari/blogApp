import { useBlogs, useUsers } from '../store'
import { useParams } from 'react-router-dom'

const UserBlogs = () => {
  const { id } = useParams()
  const blogs = useBlogs()
  const users = useUsers()

  const user = users.find(u => u.id === id)

  if (!user) {
    return(
      <div style={{ padding: '20px' }}>
        <h1>User not found</h1>
      </div>
    )
  }

  const userBlogs = blogs.filter(b => b.user.id === id)

  return (
    <div>
      <h2>{user.name}</h2>
      <ul>
        {userBlogs.map(blog => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default UserBlogs