import axios from "axios"
import {BASE_URL} from "../utils/constants"
import { addFeed } from "../utils/feedSlice";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import UserCard from "./userCard";

const Feed = () => {
  const feed = useSelector(store => store.feed)
  const dispatch = useDispatch();
  const [error, setError] = useState("")

  const getFeed = async () => {
      if(feed) return;
      try{
        const res = await axios.get(BASE_URL + "/feed", {withCredentials : true})
        dispatch(addFeed(res.data))
      }
      catch(err){
        setError(err.message)
        console.error(err?.response?.data || "Something  went wrong");
      }
    }
    
    useEffect(() => {
      getFeed();
    }, [])

    if (error) {
      return (
        <div className="flex justify-center my-10">
          <div className="text-red-500">Error: {error}</div>
        </div>
      )
    }

    if (!feed || feed.length === 0) {
      return (
        <div className="flex justify-center my-10">
          <h1 className="text-gray-500 justify-center">No new users found</h1>
        </div>
      )
    }

    return ( 
      <div className="flex justify-center my-10">
        <UserCard user={feed[0]}/>  
      </div>
    )
}

export default Feed
