import PropTypes from "prop-types";
import React from "react";

export const AddQuestionButton = ({quiz, setQuiz}) => {

    const addQuestion = async () => {
        const questionKeys = Object.keys(quiz).filter(k => !isNaN(k));
        const newId = questionKeys.length.toString();
    
        const newQuestion = {
            text: `Вопрос №${parseInt(newId) + 1}`,
            answers: [
                { text: 'Вариант ответа 1', isCorrect: false },
                { text: 'Вариант ответа 2', isCorrect: true },
                { text: 'Вариант ответа 3', isCorrect: false },
                { text: 'Вариант ответа 4', isCorrect: false }
            ]
        };
    
        await fetch(`http://localhost:5000/edit-test/${newId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newQuestion)
        });
    
        setQuiz(prev => ({
            ...prev,
            [newId]: {
                text: `Вопрос №${parseInt(newId)+1}`,
                answers: [
                    {text: 'Вариант ответа 1', isCorrect: false},
                    {text: 'Вариант ответа 2', isCorrect: true},
                    {text: 'Вариант ответа 3', isCorrect: false},
                    {text: 'Вариант ответа 4', isCorrect: false},
                ]
            }
        }));
    };
    
    return (
        <div
            style = {{
                display: 'flex',
                justifyContent: 'center',
                gap: '15px',
                marginTop: '30px',
                marginBottom: '40px'
            }}
            >
                <button
                    onClick={addQuestion}
                    style = {{
                        background: '#667eea',
                        color: 'white',
                        border: 'none',
                        padding: '14px 40px',
                        borderRadius: '8px',
                        fontSize: '20px',
                        cursor: 'pointer',
                        fontFamily: 'ui-sans-serif'
                    }}
                >
                    + Добавить вопрос
                </button>
            </div>
    )
}

AddQuestionButton.propTypes = {
    quiz: PropTypes.object.isRequired,
    setQuiz: PropTypes.func.isRequired
}