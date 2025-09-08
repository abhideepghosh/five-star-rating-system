import './StarComponent.css';
import { useState } from 'react';

const StarComponent = ({ starCount }) => {
    // rating: float, e.g. 3.5
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(null);

    // Helper to determine star type
    const getStarType = (index) => {
        const value = hoverRating !== null ? hoverRating : rating;
        if (value >= index + 1) return 'full';
        if (value >= index + 0.5) return 'half';
        return 'empty';
    };

    // Mouse event: get half or full based on mouse X
    const handleMouseMove = (e, index) => {
        const { left, width } = e.target.getBoundingClientRect();
        const x = e.clientX - left;
        if (x < width / 2) {
            setHoverRating(index + 0.5);
        } else {
            setHoverRating(index + 1);
        }
    };

    const handleClick = (e, index) => {
        const { left, width } = e.target.getBoundingClientRect();
        const x = e.clientX - left;
        if (x < width / 2) {
            setRating(index + 0.5);
        } else {
            setRating(index + 1);
        }
    };

    const handleMouseLeave = () => {
        setHoverRating(null);
    };

    return (
        <div>
            {[...Array(starCount)].map((_, index) => {
                const type = getStarType(index);
                return (
                    <span
                        key={index}
                        className={`star ${type}`}
                        onMouseMove={e => handleMouseMove(e, index)}
                        onClick={e => handleClick(e, index)}
                        onMouseLeave={handleMouseLeave}
                    >
                        &#9733;
                    </span>
                );
            })}
        </div>
    );
};

export default StarComponent;