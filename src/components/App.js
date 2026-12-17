import React, { useState } from "react";
import Review from "./Review";
import reviewes from "../data/reviewes";

const App = () => {
    const [currIdx,setCurrIdx] = useState(0);
    const handleChange = (id) => {
        setCurrIdx(id);
    }
    let len = reviewes.length-1;
    const randomId = () => {
        let rand = Math.floor(Math.random()*len)
        console.log(rand);
        setCurrIdx(rand);
    }
    return(
        <div>
            <h1 id="review-heading">Our Review</h1>
            <Review currId={currIdx} handleChange={handleChange} randomId={randomId}/>
        </div>
    )
}

export default App;