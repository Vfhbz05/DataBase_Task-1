import React from "react"
import { useNavigate } from "react-router-dom";


export const ControlButtonForHome = () => {
    const navigate = useNavigate();

    return (
        <div style = {{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '40px'}}>
                <button
                    onClick = {() => navigate('/pass-test/0')}
                    style = {{
                        color: 'black',
                        border: '1px solid #000',
                        padding: '14px 40px',
                        borderRadius: '8px',
                        fontSize: '20px',
                        cursor: 'pointer',
                        fontFamily: 'ui-sans-serif'
                    }}
                >
                    Запустить тест
                </button>

                <button
                onClick = {() => navigate('/edit-test')}
                style = {{
                    color: 'black',
                    border: '1px solid #000',
                    padding: '14px 40px',
                    borderRadius: '8px',
                    fontSize: '20px',
                    cursor: 'pointer',
                    fontFamily: 'ui-sans-serif'
                }}
                >
                    Редактировать тест
                </button>
            </div>
    )
}