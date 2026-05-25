import PropTypes from "prop-types";
import React from "react";

export const HistoryContent = ({history}) => {

    const formatDate = (dateString) => {
        const date = new Date (dateString);
        return date.toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    return(
        <div style = {{display: 'flex', flexDirection: 'column', gap: '12px'}}>
        {history.map((entry, index)=> {
            const percentage = Math.round((entry.correctAnswers / entry.totalQuestions) * 100);
                return (
                    <div
                        key = {index}
                        style = {{
                            background: '#f8f9fa',
                            borderRadius: '12px',
                            padding: '15px 20px',
                            borderLeft: `4px solid ${percentage >=70 ? '#28a745' : '#ffc107'}`,
                            transition: `transform 0.2s`,
                            cursor: 'pointer'
                        }}
                    >
                    <div style = {{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '10px'
                        }}>
                    <div style = {{ fontSize: '20px', color: '#666'}}>
                        {formatDate(entry.date)}
                    </div>
                    <div style={{
                        fontSize: '24px',
                        fontWeight: 'bold',
                        color: '#197a1e'
                    }}>
                        {percentage}%
                    </div>
                </div>
                    <div style = {{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: '10px',
                        gap: '10px'
                        }}>
                        <div style = {{ fontSize: '22px', color: '#333'}}>
                            <strong>{entry.correctAnswers} правильных ответов из {entry.totalQuestions} вопросов</strong>
                        </div>
                    </div>
                </div>
            )
        })}
        </div>
    )
}

HistoryContent.propTypes = {
    history: PropTypes.array
}
