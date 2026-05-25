import React from "react";
import PropTypes from 'prop-types';

export const Buttons = ({ setCurrent, current, totalQuestions, onFinish  }) => {

    const handleClick = ()=> {
        if(current === totalQuestions-1){
             console.log('🔵 Вызываем onFinish');
            if(onFinish){
                onFinish();
            }
        } else {
             console.log('🔵 Переходим к следующему вопросу');
            setCurrent(current+1);
        }
    };

    const handlePrev = () => {
        setCurrent(current-1);
    }

        return(
        <div style={{display: "flex", gap: "10px", marginTop: "20px"}}>
                <button
                    onClick = {handlePrev}
                    disabled = {current === 0}
                    style={{
                       flex: 1,
                       backgroundColor: current === 0 ? "#cccccc" : "#ebc82e",
                       border: 'none', 
                       padding: "30px 70px 30px 70px",
                       borderRadius: "5px",
                       color: "#000000",
                       fontSize: "20px",
                       fontFamily: "ui-sans-serif",
                       cursor: current === 0 ? "not-allowed" : "pointer"
                     }}
                >
                    Предыдущий вопрос
                </button>

                <button 
                    onClick = {handleClick}
                    style={{
                        flex: 1,
                        backgroundColor: current === totalQuestions - 1 ? "#5ed68c" : "#ebc82e", 
                        border: 'none', 
                        padding: "30px 70px 30px 70px",
                        borderRadius: "5px",
                        color: "#000000",
                        fontSize: "20px",
                        fontFamily: "ui-sans-serif"
                     }}
                >
                    {current === totalQuestions - 1 ? "Завершить тест" : "Следующий вопрос"}
                </button>
            </div>
    )
}

Buttons.propTypes = {
    setCurrent: PropTypes.func.isRequired,
    current: PropTypes.number.isRequired,
    totalQuestions: PropTypes.number.isRequired,
    onFinish: PropTypes.func
};