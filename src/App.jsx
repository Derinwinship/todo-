import React, { useState, useEffect, use } from 'react';

import './App.css'

function App() {
  const [Score, setScore] = useState(0)
  const [Wickets, setWickets] = useState(0);
  const [Balls, setBalls] = useState(0);
  const [Overs, setOvers] = useState(0);

  useEffect(() => {
    if (Balls === 6) {
      setOvers(Overs + 1);
      setBalls(0);
    }
  }, [Balls]);

  const addscore = (runs) => {
    setScore(Score + runs);
    setBalls(Balls + 1);
  }

  useEffect(() => {
    if (Wickets > 10) {
      setWickets(0);
    }
  }, [Wickets]);

  const addWickets = () => {
    setWickets(Wickets + 1);
  }

  return (
    <>
      <div>
        <h2 className="title">cricket scoreboard</h2>
        <div className="output">
          <table>
            <tr>
              <td>Score :</td> <td>{Score}</td>
            </tr>
            <tr>
              <td>Wickets:</td> <td>{Wickets}</td>
            </tr>
            <tr>
              <td>Balls :</td> <td>{Balls}</td>
            </tr>
            <tr>
              <td>Overs :</td> <td>{Overs}</td>
            </tr>
          </table>
        </div>
        <div className="btn">
          <button onClick={() => addscore(1)}>1 run</button>
          <button onClick={() => addscore(2)}> 2 run</button>
          <button onClick={() => addscore(3)}> 3 run</button>
          <button onClick={() => addscore(4)}>4 run</button>
          <button onClick={() => addscore(6)}> 6 run</button>
        </div>
        <div className="wick">
          <button onClick={() => addWickets()} className="wick">
            Wicket
          </button>
        </div>
      </div>
    </>
  );
}

export default App
