import PropTypes from "prop-types";
import React from "react";

export const AddAnswerButton = ({setQuiz, qId}) => {

        const addAnswer = (questionId) => {
        setQuiz(prev => ({
            ...prev,
            [questionId]: {
                ...prev[questionId],
                answers: [...prev[questionId].answers,
                    {text: 'Новый вариант ответа', isCorrect: false}
                ]
            }
        }));
    };

    return(
        <button
            onClick = {() => addAnswer(qId)}
            style = {{
                background: '#28a745',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '16px',
                fontFamily: 'ui-sans-serif'
            }}
        >
            + Добавить вариант ответа
        </button>
    )
}

AddAnswerButton.propTypes = {
    setQuiz: PropTypes.func.isRequired,
    qId: PropTypes.string.isRequired
}