import React from 'react';
import { voteChoice } from '../api';

function Choice({ choice }) {
  const handleVote = async () => {
    try {
      await voteChoice(choice.id);
      alert('Vote recorded!');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <span>{choice.choice_text} ({choice.votes})</span>
      <button onClick={handleVote}>Vote</button>
    </div>
  );
}

export default Choice;
