import {useState} from "react"
import axios from "axios";//same work as fetch 
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setfirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [islogin, setislogin] = useState(true)
  const dispatch = useDispatch()
  const navigate = useNavigate();   
  const [error, setError] = useState("")

  // Debug logs
  console.log("Login component state:", { emailId, password, firstName, lastName });

  const handleLogin = async() => {
    try
      {
        const res = await axios.post(BASE_URL + "/login", 
          { emailId, password }, 
          { withCredentials: true }
        );
        dispatch(addUser(res.data));
        return navigate("/")
      }
      catch(err){
        setError(err.message)
        console.error(err?.response?.data || "Something  went wrong");
      }
  }

  const handleSignup = async() => {
    try
      {
        const res = await axios.post(BASE_URL + "/signup", 
          { firstName, lastName, emailId, password }, 
          { withCredentials: true }
        );
        dispatch(addUser(res.data));
        return navigate("/profile")
      }
      catch(err){
        setError(err.message)
        console.error(err?.response?.data || "Something  went wrong");
      }
  }

  return (
    <div className="flex justify-center my-10">
      <div className="card bg-base-300 w-96 shadow-xl">
        <div className="card-body">
          <h2 className="card-title justify-center">{islogin ? "Login" : "Signup" }</h2>
          <div>
           {!islogin && <><label className="form-control w-full max-w-xs my - 2">
              <div className="label">
                  <span className = "label-text">First Name</span>
              </div>
              <input  type="text"
                      value = {firstName}
                      className="input input-bordered w-full max-w-xs"
                      onChange={(e) => {
                          setfirstName(e.target.value)
                      }}
              />
            </label>
            <label className="form-control w-full max-w-xs my - 2">
              <div className="label">
                  <span className = "label-text">Last Name</span>
              </div>
              <input  type="text"
                      value = {lastName}
                      className="input input-bordered w-full max-w-xs"
                      onChange={(e) => {
                          setlastName(e.target.value)
                      }}
              />
            </label></>}

            <label className="form-control w-full max-w-xs my - 2">
              <div className="label">
                  <span className = "label-text">Email Id</span>
              </div>
              <input  type="email" 
                      id="emailId"
                      name="emailId"
                      value = {emailId}
                      className="input input-bordered w-full max-w-xs" 
                      placeholder="Enter your email"
                      autoComplete="email"
                      onChange={(e) => {
                          setEmailId(e.target.value)
                      }}        
              />

            </label>
            <label className="form-control w-full max-w-xs my - 2">
              <div className="label">
                  <span className = "label-text">Password</span>
              </div>
              <input  type="password" 
                      id="password"
                      name="password"
                      value = {password}
                      className="input input-bordered w-full max-w-xs" 
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      onChange={(e) => {
                          setPassword(e.target.value)
                      }}        
              />

            </label>
          </div>
          <p className="text-red-500">
            {error}
          </p>
          <div className="card-actions justify-end m - 2">
            <button className="btn btn-primary" 
              onClick={islogin ? handleLogin : handleSignup}>{islogin ? "Login" : "Signup"}
            </button>
          </div>
          <p 
            className = "m-auto cursor-pointer py-2" 
            onClick={() => 
              setislogin(value => !value)
              }
          >
                <div> 
                  {islogin ? "New User? Signup Here" : "Existing User? Login here"}
                </div>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;