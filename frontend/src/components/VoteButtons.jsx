import React, { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import api from '../services/api';

export default function VoteButtons({ resourceId, initialNetScore, initialUpvotes }) {
  const [score, setScore] = useState(initialNetScore);
  const [voted, setVoted] = useState(0);

  const handleVote = async (value) => {
    try {
      const res = await api.post(`/resources/${resourceId}/vote`, { value });
      setScore(res.data.netScore);
      setVoted(value);
    } catch (err) {
      alert('Please log in to vote on academic resources.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 border border-gray-200 rounded-lg p-2 min-w-[50px]">
      <button 
        onClick={() => handleVote(1)} 
        className={`p-1 rounded hover:bg-green-100 transition ${voted === 1 ? 'text-green-600 font-bold' : 'text-gray-500'}`}
        title="Upvote (Helpful study material)"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
      <span className="font-semibold text-sm my-1 text-gray-700">{score}</span>
      <button 
        onClick={() => handleVote(-1)} 
        className={`p-1 rounded hover:bg-red-100 transition ${voted === -1 ? 'text-red-600 font-bold' : 'text-gray-500'}`}
        title="Downvote"
      >
        <ArrowDown className="w-5 h-5" />
      </button>
    </div>
  );
}
