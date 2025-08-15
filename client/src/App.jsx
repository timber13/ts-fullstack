
import React, { useState } from 'react';
import './index.css';
import Menu from './components/Menu';
import { ResultatsProvider } from './contexts/ResultatsContext';
import Resultats from './pages/Resultats';
import Classement from './pages/Classement';
import Photos from './pages/Photos';

export default function App(){
  const [activeTab, setActiveTab] = useState('resultats');
  return (
    <ResultatsProvider>
      <div className="container">
        <Menu activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab==='resultats' && <Resultats/>}
        {activeTab==='classement' && <Classement/>}
        {activeTab==='photos' && <Photos/>}
      </div>
    </ResultatsProvider>
  )
}
