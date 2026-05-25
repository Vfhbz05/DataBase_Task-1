import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import PropTypes from "prop-types";

export const ControlButton = ({quiz}) => {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);

    const saveAllChanges = async () => {
        
        setSaving(true);
        try{
            const questionKeys = Object.keys(quiz).filter(k => !isNaN(k));
            
            for(const id of questionKeys) {
                await fetch(`http://localhost:5000/edit-test/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                     body: JSON.stringify({
                        text: quiz[id].text,
                        answers: quiz[id].answers
                    })
                });
            }
            alert('Все изменения сохранены!');
        } catch (error) {
            console.log('Ошибка сохранения', error);
        } finally{
            setSaving(false);
        }
    };

    return(
        <div style = {{display: 'flex', justifyContent: 'space-between'}}>
            <button
                onClick = {() => navigate('/')}
                style = {{
                    background: '#6c757d',
                    color: 'white',
                    border: 'none',
                    padding: '14px 40px',
                    borderRadius: '8px',
                    fontSize: '20px',
                    cursor: 'pointer',
                    fontFamily: 'ui-sans-serif'
                }}
            >
                Назад
            </button>

            <button 
                onClick = {saveAllChanges}
                disabled = {saving}
                style = {{
                    background: '#28a745',
                    color: 'white',
                    border: 'none',
                    padding: '14px 40px',
                    borderRadius: '8px',
                    fontSize: '20px',
                    cursor: saving ? 'not-allowed' : 'pointer',
                    fontFamily: 'ui-sans-serif'
                }}
                >
                    {saving ? 'Сохранение' : 'Сохранить'}
                </button>
            </div>
    )
}

ControlButton.propTypes = {
    quiz: PropTypes.object.isRequired
};