import { Outlet, useNavigate } from 'react-router-dom'
import NavBar from './NavBar'
import Footer from "./Footer"
import { useDispatch, useSelector } from 'react-redux'
import {addUser} from "../utils/userSlice"
import { useEffect } from 'react';
import { profileAPI } from "../utils/api";

const Body = () => {
  const dispatch = useDispatch()
  const Navigate = useNavigate()
  const userdata = useSelector(store => store.user)

  const fetchUser = async() => {
    if(userdata) return;
    try{
        const userData = await profileAPI.getProfile();
        dispatch(addUser(userData))
      
    }
    catch(err){
      if(err.status == 401){
        Navigate("/login")
      }
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <div>
        <NavBar/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default Body
