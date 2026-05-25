import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { ControlButton, QuestionEditContent, AddQuestionButton } from "../components";

export const EditTest =  () => {
    const [loading, setLoading] = useState(true);
    const [quiz, setQuiz] = useState(null);
    
    useEffect(()=>{
        fetch('http://localhost:5000/pass-test')
        .then(res => res.json())
        .then(data => {
            setQuiz(data);
            setLoading(false);
        })
    }, [])

    if(loading) return <h2 style = {{ textAlign: 'center', marginTop: '40px'}}>Загрузка...</h2>
    if(!quiz) return <h2 style = {{ textAlign: 'center', marginTop: '40px'}}>Тест не найден...</h2>

    return (
        <div style = {{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '20px',
        }}>
            <h1 style = {{
                textAlign: 'center',
                marginBottom: '30px'
            }}>
                Pедактирование теста
            </h1>
            {<QuestionEditContent quiz = {quiz} setQuiz = {setQuiz}/>}
            <AddQuestionButton quiz = {quiz} setQuiz = {setQuiz}/>
            <ControlButton quiz = {quiz} setQuiz = {setQuiz}/>
        </div>
    )
}