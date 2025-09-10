import React, { useEffect, useState } from 'react';
import axios from 'axios';

function QuestionsList() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const api = process.env.REACT_APP_API_URL || 'http://localhost:8000';

    axios.get(`${api}/api/v1/questions/`, { withCredentials: true })
      .then(res => {
        if (Array.isArray(res.data)) {
          setQuestions(res.data);
        } else {
          setQuestions([]);
          console.warn('API returned non-array:', res.data);
        }
      })
      .catch(err => setError(err.message || 'Unknown error'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading questions...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <ul>
      {questions.map(q => (
        <li key={q.id}>
          <strong>{q.question_text}</strong>
          <ul>
            {(q.choices || []).map(c => (
              <li key={c.id}>{c.choice_text} (votes: {c.votes})</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export default QuestionsList;
