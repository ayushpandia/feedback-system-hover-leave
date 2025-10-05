import { useState } from "react";

export default function StarRating() {
  const [beforeHoverState, setBeforeHoverState] = useState(
    new Array(5).fill(false)
  );
  const [starState, setStarState] = useState(new Array(5).fill(false));

  const handleClick = (e) => {
    let starIdx = e.target.getAttribute("data-id");
    if (starIdx == null) {
      return;
    }
    starIdx = parseInt(starIdx);
    const newState = starState.map((_, idx) => idx <= starIdx);
    setStarState(newState);
    setBeforeHoverState(newState);
  };

  const handleHover = (e) => {
    let starIdx = e.target.getAttribute("data-id");
    if (starIdx == null) {
      return;
    }
    starIdx = parseInt(starIdx);
    setBeforeHoverState(starState);
    setStarState((prevState) => {
      return prevState.map((_, idx) => idx <= starIdx);
    });
  };

  const handleLeave = (e) => {
    let starIdx = e.target.getAttribute("data-id");
    if (starIdx == null) {
      return;
    }
    setStarState(beforeHoverState);
  };

  return (
    <div className="feedback-component">
      <h1>Star Ratings</h1>
      <div className="stars-container" onClick={handleClick}>
        {[0, 1, 2, 3, 4].map((starIdx) => {
          return (
            <div
              data-id={starIdx}
              className={
                starState[starIdx]
                  ? "stars-component-clicked"
                  : "stars-component"
              }
              onMouseOver={handleHover}
              onMouseLeave={handleLeave}
            >
              &#9733;
            </div>
          );
        })}
      </div>
    </div>
  );
}
