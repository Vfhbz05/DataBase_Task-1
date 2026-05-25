const QuizModel = require('./models/Quiz')
const chalk = require('chalk')

async function getTest (){
    const testDoc  = await QuizModel.findOne({})
    
    const { _id, __v, answers, ...questions } = testDoc.toObject()
    
    console.log(chalk.bgGreenBright('Данные загружены'))

    return questions
}

async function addQuestion(questionData){
    let testDoc = await QuizModel.findOne({})
    

    if (!testDoc) {
    testDoc = new QuizModel({})
    }

    const docObject = testDoc.toOject()
    const questionKeys = Object.keys(docObject).filter(k => !isNaN(k) && k !== '_id')
    const nextIndex = Object.keys(testDoc).filter(k => !isNaN(k)).length

    testDoc.set(nextIndex, questionData)

    await testDoc.save()

    console.log(chalk.bgAnsi256('Вопрос добавлен'))

    return testDoc
}

async function deleteQuestion (questionId){
    const testDoc  = await QuizModel.findOne({})

    const docObject = testDoc.toObject()
    const questionKeys = Object.keys(docObject).filter(key => !isNaN(key))

    const updatedDoc = {}
    let newIndex = 0

    for(let i=0; i<questionKeys.length; i++){
        if(questionKeys[i] !== questionId){
            updatedDoc[newIndex.toString()] = docObject[questionKeys[i]]
            newIndex++
        }
    }

    await QuizModel.replaceOne(
        {_id: testDoc._id},
        updatedDoc
    )

    console.log(chalk.bgRedBright('Вопрос удалён'))

    return updatedDoc
}

async function updateQuestion (questionId, updatedData){
    
    const testDoc = await QuizModel.findOne({})
    
    testDoc.set(questionId, updatedData)

    await testDoc.save()

    return updatedData
}

module.exports = {
    getTest,
    addQuestion,
    deleteQuestion,
    updateQuestion
}