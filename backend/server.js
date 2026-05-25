const cors = require("cors")
const chalk = require('chalk')
const express = require('express')
const path = require('path')
const mongoose = require('mongoose')
const {getTest, addQuestion, deleteQuestion, updateQuestion} = require('./controller')

const app = express()

const port = 5000

app.use(express.urlencoded({
    extended:true
}))
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(express.json())


app.get("/pass-test", async (req, res)=> {
    try{
        const test = await getTest()
        res.json(test)
        
    } catch (err){
        console.log("Get error", err)
    }
})

app.post("/edit-test/:id", async (req, res) => {
    try{
        const question = req.body
        console.log(question)
        const newTest = await addQuestion(question)
        res.status(201).json(newTest)
        } catch (err){
        console.error('Creation error', err)
        res.render('')
    }
})

app.delete("/edit-test/:id", async (req, res) => {
    try{
        const { id } = req.params
        
        const result = await deleteQuestion(id)

        res.json({
            message: 'Вопрос удален',
            questions: result
        })

    } catch(err){
        console.log('Delete error:', err)
    }
})

app.put("/edit-test/:id", async (req, res) => {
    try{
        const { id } = req.params
        const updatedData = req.body

        const result = await updateQuestion(id, updatedData)

        res.json({
            message: 'Вопрос обновлен',
            question: result
        })

    } catch(err){
        console.log('Update error', err)
    }
})

mongoose.connect('mongodb+srv://marymyasnikova501_db_user:123789Mm@cluster1.scmkdst.mongodb.net/testDataBase?appName=Cluster1').then(()=>{
    app.listen(port, () => {
    console.log(chalk.green(`Server was started`))
})
})
