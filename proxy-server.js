import express from 'express'
import cors from 'cors'
import axios from 'axios'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

// Proxy for Login
app.post('/login', async (req, res) => {
  try {
    const response = await axios.post('https://apis.ccbp.in/login', req.body)
    res.json(response.data)
  } catch (error) {
    res.status(error.response?.status || 500).json(error.response?.data || { error: 'Server error' })
  }
})

// Proxy for Top Rated Books
app.get('/top-rated-books', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    const response = await axios.get('https://apis.ccbp.in/book-hub/top-rated-books', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    res.json(response.data)
  } catch (error) {
    res.status(error.response?.status || 500).json(error.response?.data || { error: 'Server error' })
  }
})

// Proxy for Books
app.get('/books', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    const { shelf = 'ALL', search = '' } = req.query
    const response = await axios.get(
      `https://apis.ccbp.in/book-hub/books?shelf=${shelf}&search=${search}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    res.json(response.data)
  } catch (error) {
    res.status(error.response?.status || 500).json(error.response?.data || { error: 'Server error' })
  }
})

// Proxy for Book Details
app.get('/books/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    const response = await axios.get(`https://apis.ccbp.in/book-hub/books/${req.params.id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    res.json(response.data)
  } catch (error) {
    res.status(error.response?.status || 500).json(error.response?.data || { error: 'Server error' })
  }
})

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`)
})
