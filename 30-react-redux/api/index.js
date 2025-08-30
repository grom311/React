const express = require('express')
const cors = require('cors')

const booksData = require('./data/books.json')
function getRandomBook() {
    const randomIndex = Math.floor(Math.random() * booksData.length)
    const randomBook = booksData[randomIndex]
    return randomBook
}

const app = express()

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000') // Or '*' for all origins
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    next()
})

app.get('/random-book', (req, res) => {
    res.json(getRandomBook())
})

app.get('/random-book-delayed', (req, res) => {
    setTimeout(() => {
        res.json(getRandomBook())
    }, 2000)
    // res.json(randomBook)
})

const port = process.env.PORT || 4000
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
