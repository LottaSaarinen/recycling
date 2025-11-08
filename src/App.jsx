import { useState } from 'react';
import GameBoard from './components/GameBoard';  // <-- huom! polku components-kansioon
import './App.css'


function App() {
  return (
    <div className="App">
      <GameBoard />
    </div>
  );
}

export default App;
 