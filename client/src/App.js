import { useEffect } from 'react'
import Login from './components/Login'
import BlogList from './components/BlogList'
import UserList from './components/UserList'
import Notification from './components/notification'
import {
  Routes, Route, Link, Navigate,
  useMatch, useNavigate
} from 'react-router-dom'
import Blog from './components/Blog'
import BlogAdditionForm from './components/BlogAdditionForm'
import UserBlogs from './components/UserBlogs'
import { Button, Container, AppBar, Toolbar, Box, Typography } from '@mui/material'
import ErrorBoundary from './ErrorBoundary'
import { useBlogActions } from './store'
import { useBlogs } from './store'
import { useUserActions } from './store'
import { useUser, setUser } from './store'

const App = () => {
  const navigate = useNavigate()
  const blogs = useBlogs()
  const { initialize } = useBlogActions()
  const user = useUser()
  const { getSignedInUser, removeSignedInUser } = useUserActions()

  useEffect(() => {
    getSignedInUser()
  }, [getSignedInUser])

  const handleLogout = () => {
    removeSignedInUser()
    navigate('/')
  }
  const padding = {
    padding: 5
  }

  useEffect(() => {
    initialize()
  }, [initialize])

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs.find(b => b.id === match.params.id)
    : null

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" style={padding}>
            blog app
          </Typography>

          <Box sx={{ ml: 'auto' }}>
            <Button color="inherit" component={Link} to="/" sx={style}>
              blogs
            </Button>

            <Button color="inherit" component={Link} to="/users" sx={style}>
              users
            </Button>

            <Button color="inherit" component={Link} to="/create" sx={style}>
              new blog
            </Button>

            {!user && (
              <Button color="inherit" component={Link} to="/login" sx={style}>
                login
              </Button>
            )}

            {user && (
              <span style={padding}>
                <Button color="inherit" onClick={() => handleLogout()} sx={style}>
                  logout
                </Button>
              </span>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Notification />

      <ErrorBoundary>
        <Routes>
          <Route
            path="/blogs/:id"
            element={
              <Blog
                blog={blog}
                userid={user?.id}
              />
            }
          />

          <Route
            path="/users/:id"
            element={<UserBlogs />}
          />

          <Route path="/" element={<BlogList />} />
          <Route path="/blogs" element={<BlogList />} />
          <Route path="/users" element={user ? <UserList /> : <Navigate to="/login" />} />
          <Route path="/create" element={user ? <BlogAdditionForm /> : <Navigate to="/login" />} />

          <Route
            path="/login"
            element={
              user
                ? <Navigate to="/" />   // jos kirjautunut → pois login-sivulta
                : <Login setUser={setUser} />
            }
          />
          <Route path="*" element={<div style={{ padding: '20px' }}><h1>404 - Page not found</h1></div>} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App