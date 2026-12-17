import React from "react";
import reviewes from "../data/reviewes";

const Review = ({ currId,handleChange,randomId }) => {
    let id = reviewes[currId].id;
    return (
        <div className="review" key={currId}>
            <h3 className="author" id={"author-"+id}>{reviewes[currId].name}</h3>
            <h3 className="job">{reviewes[currId].job}</h3>
            <img className="person-img" style={{ width: '100px', height: "100px" }} src={reviewes[currId].image} alt="img" />
            <p className="info">{reviewes[currId].text}</p>
            <div>
                <button className="prev-btn" onClick={()=>handleChange(currId > 0 ? (currId = currId - 1) : 0)}>prev</button>
                <button className="random-btn" onClick={()=>randomId()}>surprise me</button>
                <button className="next-btn" onClick={()=>handleChange(currId < reviewes.length-1 ? (currId = currId + 1) : 3)}>next</button>
            </div>
        </div>
    )
}

export default Review;