const path = require('path')
const dotenv = require('dotenv')

const serverEnvPath = path.resolve(__dirname, '../.env')

dotenv.config({ path: serverEnvPath })

console.log('NODE_ENV:', process.env.NODE_ENV)
console.log('TEST_MONGODB_URI exists:', !!process.env.TEST_MONGODB_URI)
console.log('MONGODB_URI from config:', config.MONGODB_URI)

const PORT = process.env.PORT || 3003
const MONGODB_URI = process.env.NODE_ENV === 'test'
  ? process.env.TEST_MONGODB_URI || process.env.MONGODB_URI
  : process.env.MONGODB_URI

module.exports = { MONGODB_URI, PORT }