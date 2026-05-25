import PropTypes from "prop-types";
import React from "react";

export const AnswerEditContent = ({quiz, setQuiz, question, qId}) => {
    const updateAnswerText = (questionId, answerIndex, newText) => {
        setQuiz(prev => ({
            ...prev,
            [questionId]: {
                ...prev[questionId],
                answers: prev[questionId].answers.map((answer, idx) => 
                    idx === answerIndex ? {...answer, text: newText} : answer
                )
            }
        }));
    };

    const toggleCorrectAnswer = (questionId, answerIndex) => {
        setQuiz(prev => ({
            ...prev,
            [questionId]: {
                ...prev[questionId],
                answers: prev[questionId].answers.map((answer, idx) => ({
                    ...answer,
                    isCorrect: idx === answerIndex
                }))
            }
        }));
    };

    const deleteAnswer = (questionId, answerIndex) => {
        const question = quiz[questionId];
        if(question.answers.length === 1){
            alert('У вопроса должно быть хотя бы 2 варианта ответа');
            return;
        }

        setQuiz(prev => ({
            ...prev,
            [questionId]: {
                ...prev[questionId],
                answers: prev[questionId].answers.filter((a, idx) => idx !== answerIndex)
            }
        }))
    };

    return(
        <div>
            {question.answers.map((answ, aIdx) => (
                <div key = {aIdx} style = {{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '10px'
                }}>
                <input 
                    type="radio"
                    name = {`correct-${qId}`}
                    checked = {answ.isCorrect === true}
                    onChange = {()=> toggleCorrectAnswer(qId, aIdx)}
                    style = {{  
                        width: '20px', 
                        height: '20px', 
                        cursor: 'pointer',
                    }}
                />
                <input 
                    type="text"
                    value = {answ.text}
                    onChange = {(event) => updateAnswerText(qId, aIdx, event.target.value)}
                    style = {{
                        flex: 1,
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '6px',
                        fontSize: '16px',
                        fontFamily: 'ui-sans-serif'
                    }} 
                />
                <button
                    onClick = {() => deleteAnswer(qId, aIdx)}
                    style = {{
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontFamily: 'ui-sans-serif'
                    }}
                >
                    Удалить
                </button>
        </div>
        ))}
    </div>
    )
}

AnswerEditContent.propTypes = {
    quiz: PropTypes.object.isRequired,
    setQuiz: PropTypes.func.isRequired,
    question: PropTypes.array.isRequired,
    qId: PropTypes.string.isRequired
};