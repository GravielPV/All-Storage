import React from 'react';
import './StarRating.css';
import { FiStar } from 'react-icons/fi';
import { getStarRating } from '../../utils/helpers';

const StarRating = ({ rate, count }) => {
  const { fullStars, hasHalf, emptyStars } = getStarRating(rate);

  return (
    <div className="star-rating">
      <div className="star-rating__stars">
        {[...Array(fullStars)].map((_, i) => (
          <FiStar key={`full-${i}`} className="star-rating__star star-rating__star--full" />
        ))}
        {hasHalf && <FiStar className="star-rating__star star-rating__star--half" />}
        {[...Array(emptyStars)].map((_, i) => (
          <FiStar key={`empty-${i}`} className="star-rating__star star-rating__star--empty" />
        ))}
      </div>
      <span className="star-rating__rate">{rate}</span>
      {count !== undefined && <span className="star-rating__count">({count})</span>}
    </div>
  );
};

export default React.memo(StarRating);
