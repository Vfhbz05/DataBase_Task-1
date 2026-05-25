import React from "react";
import { useEffect, useState } from 'react';
import { Buttons, QuestionContent } from "../components";
import { useNavigate, useParams } from "react-router-dom";
import PropTypes from "prop-types";

export const PassTest = ({ onSaveResult }) => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [current, setCurrent] = useState(id ? parseInt(id) : 0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:5000/pass-test")
        .then((response) => response.json())
        .then((data) => {
            setQuiz(data);
            setLoading(false);
        })
    }, []);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    const goToQuestion = (index) => {
        setCurrent(index);
        navigate(`/pass-test/${index}`)
    };

    const selectAnswer = (answerIndex) => {
        const copy = [...answers];
        copy[current] = answerIndex;
        setAnswers(copy);
    };

    const totalQuestions  = Object.keys(quiz).filter(key => key !== '_id').length;
    const currentQuestion = quiz[current] || quiz[String(current)];

        const finishTest = () => {
        let correct = 0;
        
        const questionKeys = Object.keys(quiz).filter(key => key !== '_id');

        for(let i = 0; i < questionKeys.length; i++){
            const questionId = questionKeys[i];
            const userAnswer = answers[i];
            const question = quiz[questionId];

            if(userAnswer !== undefined &&
                question.answers[userAnswer] &&
                question.answers[userAnswer].isCorrect === true){
                    correct++;
                }
        }

        const resultData = {
        date: new Date().toISOString(),
        totalQuestions,
        correctAnswers: correct
        }; 

        if(onSaveResult){
            onSaveResult(resultData);
        }

        navigate('/');

    }

   
    return(
        <div style = {{ maxWidth: "800px", margin:"0 auto"}}>
            <div style={{ fontSize: "18px", color: "#666", marginBottom: "20px", textAlign: "center"}}>
                {current + 1} / {totalQuestions}
            </div>
            <h2 style={{ fontSize: "24px", marginBottom: "30px", lineHeight: "1.4" }}>
                {currentQuestion.text}
            </h2>
            < QuestionContent 
                current = {current} 
                currentQuestion = {currentQuestion}
                selectAnswer = {selectAnswer}
                answers = {answers}
            />
            <Buttons 
                setCurrent = {goToQuestion} 
                current = {current} 
                totalQuestions = {totalQuestions} 
                onFinish = {finishTest}
            />
        </div>
    )
}

PassTest.propTypes = {
    onSaveResult: PropTypes.func.isRequired
}