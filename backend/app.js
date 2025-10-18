import express from 'express'
import  {getAllNotes, getNote, createNote} from './database.js'

const app = express()

app.get("/notes", async (req, res) => {
    const notes = await getAllNotes()
    res.send(notes)
})

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).send('Something broke!')
})

app.listen(8080, () => {
    console.log('Successfully connected to port 8080')
})