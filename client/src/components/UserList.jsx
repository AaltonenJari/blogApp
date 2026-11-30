import { useEffect } from 'react'
import { useUsers } from '../store'
import { useUserActions } from '../store'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material'

const UserList = () => {
  const { getAllUsers } = useUserActions()
  useEffect(() => {
    getAllUsers()
  }, [getAllUsers])
  const users = useUsers()

  return (
    <div>
      <h2>Users</h2>
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ '& .MuiTableCell-root': { fontWeight: 'bold' } }}>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Blogs Created</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.blogs.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default UserList