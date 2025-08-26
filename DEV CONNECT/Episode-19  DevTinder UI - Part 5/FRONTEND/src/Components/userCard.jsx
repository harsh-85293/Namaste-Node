import React, { useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import {BASE_URL} from "../utils/constants"
import { removeFeed } from "../utils/feedSlice";

const UserCard = ({user}) => {
  const {_id, firstName, lastName, photoUrl, age, gender, about} = user;
  const dispatch = useDispatch();
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleRequest = async(status, userId) => {
    setIsLoading(true);
    setError("");
    
    try {
      console.log(`Sending ${status} request for user ${userId}`);
      console.log(`Making request to: ${BASE_URL}/request/send/${status}/${userId}`);
      console.log(`Cookies being sent:`, document.cookie);
      
      const response = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId, 
        {}, 
        {withCredentials: true} 
      );
      
      console.log("Request successful:", response.data);
      
      // Only remove from feed if the request was successful
      if (response.status === 200 || response.status === 201) {
        dispatch(removeFeed(userId));
        console.log(`User ${userId} removed from feed after ${status} request`);
      }
    } 
    catch (err) {
      const errorMessage = err?.response?.data?.message || err.message || "Something went wrong";
      setError(errorMessage);
      console.error("Request failed:", err?.response?.data || err.message);
      console.error("Full error object:", err);
      console.error("Response status:", err?.response?.status);
      console.error("Response headers:", err?.response?.headers);
    } finally {
      setIsLoading(false);
    }
  }
  
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
            <img
            src={user.photoUrl}
            alt="Shoes" />
        </figure>
        <div className="card-body"> 
            <h2 className="card-title">{firstName + " " + lastName}</h2>
            {about && <p className="text-gray-600 mb-2">{about}</p>}
            {age && gender && <p>{age + " " + gender} </p>}
            
            {/* Display error message if there is one */}
            {error && (
              <div className="alert alert-error mb-4">
                <span>{error}</span>
              </div>
            )}
            
            <div className="card-actions justify-center my-4">
              <button 
                className="btn btn-primary" 
                onClick={() => handleRequest("ignore", _id)}
                disabled={isLoading}>
                {isLoading ? "Processing..." : "Ignore"}
              </button>
              
              <button 
                className="btn btn-secondary" 
                onClick={() => handleRequest("interested", _id)}
                disabled={isLoading}>
                {isLoading ? "Processing..." : "Interested"}
              </button>
            </div>
        </div>
    </div>
  )
}

export default UserCard
