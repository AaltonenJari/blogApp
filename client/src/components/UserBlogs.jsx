import { useBlogs, useUsers } from '../store'

const UserBlogs = ({ userId }) => {
  const blogs = useBlogs()
  const users = useUsers()
  const user = users.find(u => u.id === userId)

  if (!user) {
    return(
      <div style={{ padding: '20px' }}><h1>User not found</h1>
      </div>
    )
  }

  const userBlogs = blogs.filter(b => b.user.id === userId)
  if (!userBlogs || userBlogs.length === 0) {
    return(
      <div style={{ padding: '20px' }}><h1>userBlogs not found</h1>
      </div>
    )
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <h3>Added blogs</h3>
      <ul>
        {userBlogs.map(blog => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default UserBlogs