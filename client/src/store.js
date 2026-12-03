import { create } from 'zustand'
import blogService from './services/blogs'
import { getUser, saveUser, removeUser } from './services/persistentUser'

const useUserStore = create((set) => ({
  user: null,
  users: [],
  setUser: (user) => set({ user }),
  setUsers: (users) => set({ users }),

  actions: {
    getSignedInUser: () => {
      const user = getUser()

      if (user) {
        set({ user })
        blogService.setToken(user.token)
      }
    },
    saveSignedInUser: (user) => {
      saveUser(user)
      set({ user })
      blogService.setToken(user.token)
    },
    removeSignedInUser: () => {
      removeUser()
      set({ user: null })
      blogService.setToken(null)
    },
    getAllUsers: async () => {
      try {
        const response = await fetch('/api/users')
        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }
        const data = await response.json()
        set({ users: data })
      } catch (error) {
        console.error('Error fetching users:', error)
      }
    },
    getUserById: async (id) => {
      try {
        const response = await fetch(`/api/users/${id}`)
        if (!response.ok) {
          throw new Error('Failed to fetch user')
        }
        const data = await response.json()
        return data
      } catch (error) {
        console.error('Error fetching user:', error)
        return null
      }
    }
  },
}))

export const setUser = (user) => {
  useUserStore.setState({ user })
}
export const useUser = () => useUserStore((state) => state.user)
export const useSetUser = () => useUserStore((state) => state.setUser)
export const useUsers = () => useUserStore((state) => state.users)
export const useSetUsers = () => useUserStore((state) => state.setUsers)
export const useUserActions = () => useUserStore((state) => state.actions)

const useBlogStore = create((set) => ({
  blogs: [],
  setBlogs: (blogs) => set({ blogs }),

  actions: {
    initialize: async () => {
      try {
        const blogs = await blogService.getAll()
        set({ blogs })
      } catch (error) {
        console.error('Error fetching blogs:', error)
      }
    },
    add: async (blogObject) => {
      try {
        const returnedBlog = await blogService.create(blogObject)
        set((state) => ({ blogs: state.blogs.concat(returnedBlog) }))
        return returnedBlog
      } catch (error) {
        throw new Error(`Error creating blog: ${error.response.data.error}`)
      }
    },
    update: async (id, updatedBlog) => {
      try {
        const returnedBlog = await blogService.update(id, updatedBlog)
        set((state) => ({
          blogs: state.blogs.map((blog) =>
            blog.id !== id ? blog : returnedBlog
          ),
        }))
        return returnedBlog
      } catch (error) {
        throw new Error(`Error updating blog: ${error.response.data.error}`)
      }
    },
    delete: async (id) => {
      try {
        await blogService.remove(id)
        set((state) => ({
          blogs: state.blogs.filter((blog) => blog.id !== id),
        }))
      } catch (error) {
        throw new Error(`Error deleting blog: ${error.response.data.error}`)
      }
    },
    addBlogComment: async (commentObject) => {
      try {
        const { blogId, comment } = commentObject
        const returnedBlog = await blogService.addComment(blogId, comment)
        set((state) => ({
          blogs: state.blogs.map((blog) =>
            blog.id === blogId ? returnedBlog : blog
          ),
        }))
        return returnedBlog
      } catch (error) {
        throw new Error(`Error adding a blog comment: ${error.response.data.error}`)
      }
    }
  },

  notificationMessage: null,
  notificationStatus: null,

  notificationActions: {
    setNotificationMessage: (message) => set({ notificationMessage: message }),
    setNotificationStatus: (status) => set({ notificationStatus: status }),
  }
}))

export const useBlogs = () => useBlogStore((state) => state.blogs)
export const useSetBlogs = () => useBlogStore((state) => state.setBlogs)
export const useBlogActions = () => useBlogStore((state) => state.actions)

export const useNotificationMessage = () => useBlogStore((state) => state.notificationMessage)
export const useNotificationStatus = () => useBlogStore((state) => state.notificationStatus)
export const useNotificationActions = () => useBlogStore((state) => state.notificationActions)