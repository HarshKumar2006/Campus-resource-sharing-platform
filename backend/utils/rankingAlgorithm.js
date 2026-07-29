/**
 * HackerNews + Wilson Score Hybrid Ranking Algorithm
 * Calculates algorithmic score for content curation based on net votes and time decay.
 * @param {number} upvotes - Number of upvotes
 * @param {number} downvotes - Number of downvotes
 * @param {Date} createdAt - Resource creation timestamp
 * @param {number} gravity - Time decay gravity (default 1.5)
 * @returns {number} Calculated algorithmic score
 */
function calculateAlgorithmicScore(upvotes, downvotes, createdAt, gravity = 1.5) {
  const netVotes = upvotes - downvotes;
  const now = new Date();
  const ageInHours = Math.max(0.5, (now - new Date(createdAt)) / (1000 * 60 * 60));
  
  // Base score with time decay
  const timeDecayScore = (netVotes + 10) / Math.pow(ageInHours + 2, gravity);
  
  // Wilson score lower bound for confidence ranking
  const n = upvotes + downvotes;
  if (n === 0) return timeDecayScore;
  
  const z = 1.96; // 95% confidence
  const phat = upvotes / n;
  const wilsonScore = (phat + z * z / (2 * n) - z * Math.sqrt((phat * (1 - phat) + z * z / (4 * n)) / n)) / (1 + z * z / n);
  
  // Combine time decay and confidence
  return Number((timeDecayScore * 0.7 + wilsonScore * 100 * 0.3).toFixed(4));
}

module.exports = { calculateAlgorithmicScore };
