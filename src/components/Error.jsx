import React from "react";
import { use } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Error(){
    const navigate=useNavigate();
    return (
        <div>
        <p>404 not found</p>
        <button onClick={()=>{navigate("/")}}>Go Back</button>
        </div>
    )
}
export default Error