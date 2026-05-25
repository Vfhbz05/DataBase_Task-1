import React, { useEffect, useState } from "react";
import { Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { PassTest } from './pages/PassTest';
import { EditTest } from './pages/EditTest';


export const App = () => {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('quizHistory');

    if(savedHistory){
      setHistory(JSON.parse(savedHistory))
    }
  }, []);

  const addHistoryEntry = (entry) => {
    const newHistory = [entry, ... history];
    setHistory(newHistory);
    localStorage.setItem('quizHistory', JSON.stringify(newHistory));
  }

  return (
      <Routes>
        <Route path = "/" element = {<Home history = {history}/>}/>
        <Route path = "/pass-test/:id" element = {<PassTest onSaveResult = {addHistoryEntry}/>}/>
        <Route path = "/edit-test" element = {<EditTest />}/>
      </Routes>
  );
}

export default App;
