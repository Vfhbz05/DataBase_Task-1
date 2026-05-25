import PropTypes from "prop-types";
import React from "react";


export const QuestionContent = ({ current, currentQuestion, selectAnswer, answers }) => {
    return(
              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                {currentQuestion.answers.map((el, index) => (
                    <div
                        key={index}
                        onClick={() => selectAnswer(index)}
                        style={{
                            border: answers[current] === index 
                                ? "2px solid #667eea" 
                                : "1px solid #e0e0e0",
                            borderRadius: "12px",
                            padding: "20px",
                            cursor: "pointer",
                            backgroundColor: answers[current] === index 
                                ? "#f0f0ff" 
                                : "white",
                            transition: "all 0.2s",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center" }}>
                            <div style={{
                                width: "28px",
                                height: "28px",
                                borderRadius: "50%",
                                border: answers[current] === index 
                                    ? "2px solid #667eea" 
                                    : "1px solid #ccc",
                                marginRight: "15px",
                                backgroundColor: answers[current] === index 
                                    ? "#667eea" 
                                    : "white",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}>
                                {answers[current] === index && (
                                    <div style={{
                                        width: "12px",
                                        height: "12px",
                                        borderRadius: "50%",
                                        backgroundColor: "white"
                                    }} />
                                )}
                            </div>
                            <span style={{ fontSize: "18px", color: "#333", lineHeight: "1.4" }}>
                                {el.text}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
    )
};
    
    QuestionContent.propTypes = {
        current: PropTypes.number.isRequired,
        currentQuestion: PropTypes.object.isRequired,
        selectAnswer: PropTypes.func.isRequired,
        answers: PropTypes.array.isRequired
    };