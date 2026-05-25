import PropTypes from 'prop-types';
import React from 'react';
import { ControlButtonForHome, HistoryContent } from '../components';

export const Home = ({ history }) => {

    return(
        <div style = {{ maxWidth: '800px', margin: '0 auto', padding: '20px'}}>
            <ControlButtonForHome/>
            <div>
                <h2 style = {{
                    textAlign: 'left',
                    marginBottom: '15px',
                    color: '#333',
                    paddingBottom: '10px'
                }}>
                    История прохождений
                </h2>
                {history.length === 0 ? (
                    <div style = {{
                        textAlign: 'center',
                        padding: '40px',
                        background: '#f8f9fa',
                        borderRadius: '12px',
                        color: '#666'
                    }}>
                        Пока нет ни одного прохождения. Пройдите тест!
                    </div>
                ) : (
                    <HistoryContent history = {history}/>
                )}
            </div>
        </div>
    )
}

Home.propTypes = {
    history: PropTypes.array.isRequired
}