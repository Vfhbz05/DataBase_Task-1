const mongoose = require('mongoose')

const answerSchema = new mongoose.Schema({
    text: { type: String, required: true },
    isCorrect: { type: Boolean, required: true }
})

const questionSchema = new mongoose.Schema({
    text: { type: String, required: true },
    answers: { type: [answerSchema], required: true }
})

const quizSchema = new mongoose.Schema({}, { strict: false })

const QuizModel = mongoose.model('QuizModel', quizSchema, 'quizmodels')

module.exports = QuizModel