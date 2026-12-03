import { useState } from 'react'
import loginService from '../services/login'
import LoginForm from './LoginForm'
import { useNotificationActions } from '../store'
import { useUserActions } from '../store'

const Login = ()  => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const { setNotificationMessage, setNotificationStatus } = useNotificationActions(state => ({
    setNotificationMessage: state.setNotificationMessage,
    setNotificationStatus: state.setNotificationStatus
  }))
  const { saveSignedInUser } = useUserActions()

  const handleLogin = async event => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })

      saveSignedInUser(user)

      setUsername('')
      setPassword('')
    } catch {
      const notificationMessage = 'wrong username or password'
      setNotificationMessage(notificationMessage)
      setNotificationStatus('error')
      setTimeout(() => {
        setNotificationMessage(null)
        setNotificationStatus(null)
      }, 5000)
    }
  }

  return (
    <div>
      <LoginForm
        username={username}
        password={password}
        handleUsernameChange={({ target }) => setUsername(target.value)}
        handlePasswordChange={({ target }) => setPassword(target.value)}
        handleSubmit={handleLogin}
      />
    </div>
  )
}

export default Login