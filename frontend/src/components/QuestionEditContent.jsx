import React from "react";
import { AnswerEditContent } from "./AnswerEditContent";
import { AddAnswerButton } from "./AddAnswerButton";
import PropTypes from "prop-types";

export const QuestionEditContent = ({quiz, setQuiz}) => {

    const deleteQuestion = async (questionId) => {
        try{
            const questionKeys = Object.keys(quiz).filter(k => !isNaN(k));
            
            for(const id of questionKeys) {
                if (id !== questionId) {  
                await fetch(`http://localhost:5000/edit-test/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        text: quiz[id].text,
                        answers: quiz[id].answers
                    })
                });
            }
        }
            await fetch(`http://localhost:5000/edit-test/${questionId}`, {
                method: 'DELETE'
            });

            const res = await fetch('http://localhost:5000/pass-test');
            const data = await res.json();
            setQuiz(data);
            alert('Вопрос удалён');

        } catch (error) {
            console.log('Ошибка удаления', error)
        }
    };

    const updateQuestionText = (questionId, newText) => {
        setQuiz(prev => ({
            ...prev,
            [questionId] : {
                ...prev[questionId],
                text: newText
            }
        }));
    };

    const questionKeys = Object.keys(quiz).filter(k => !isNaN(k));

    return (
        questionKeys.map((qId, idx) => {
            const question = quiz[qId];
                return(
                    <div key = {qId} style = {{
                        background: "#f8f9fa",
                        borderRadius: '12px',
                        padding: '20px',
                        marginBottom: '20px',
                        border: '1px solid #e0e0e0'
                    }}>
                        <div style = {{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '15px'
                        }}>
                            <h3>Вопрос №{idx+1}</h3>
                            <button onClick = {() => deleteQuestion(qId)} style = {{
                                background: '#dc3545',
                                color: 'white',
                                border: 'none',
                                padding: '6px 12px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontFamily: 'ui-sans-serif'
                            }}>
                                Удалить вопрос
                            </button>
                        </div>

                        <input 
                            type="text"
                            value = {question.text}
                            onChange={(e)=> updateQuestionText(qId, e.target.value)}
                            style = {{
                                width: `97%`,
                                padding: '10px',
                                marginBottom: '15px',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                                fontSize: '16px',
                                fontFamily: 'ui-sans-serif'
                            }}
                        />
                        <AnswerEditContent 
                            quiz = {quiz} 
                            setQuiz = {setQuiz} 
                            question = {question}
                            qId = {qId}
                        />
                        <AddAnswerButton setQuiz = {setQuiz} qId = {qId}/>
                    </div>
                );
            })
    )
}

QuestionEditContent.propTypes = {
    quiz: PropTypes.object.isRequired,
    setQuiz: PropTypes.func.isRequired
}