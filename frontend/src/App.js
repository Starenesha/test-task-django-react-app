import React, { useState } from 'react';
import Login from './components/Login';
import QuestionsList from './components/QuestionsList';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h1>Questions App</h1>
      {isLoggedIn ? (
        <QuestionsList />
      ) : (
        <Login onLogin={setIsLoggedIn} />
      )}
    </div>
  );
}

export default App;
