import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { removeUser } from "../utils/userSlice";

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async() => {
    try {
      await axios.post(
        BASE_URL + "/logout",
        {},
        {withCredentials: true}
      );
      // Clear user from Redux state
      dispatch(removeUser(null));
      // Navigate to login page
      navigate("/login");
    } 
    catch (err) {
      console.error("Logout error:", err);
      // Even if API call fails, clear local state and redirect
      dispatch(removeUser(null));
      navigate("/login");
    }
  }

  return (
    <div className="navbar bg-base-300">
      <div className="flex-1">
        <Link to = "/" className="btn btn-ghost text-xl">DevConnect</Link>
      </div>

      {user && (
        <div className="flex-none gap-2">
          <div className="hidden sm:block">Welcome, {user.firstName}</div>

          {/* Add navigation links */}
          <Link to="/" className="btn btn-ghost btn-sm">
            Home
          </Link>
          <Link to="/feed" className="btn btn-ghost btn-sm">
            Feed
          </Link>

          <div className="dropdown dropdown-end mx-5 flex">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full overflow-hidden">
                <img alt="user photo" src={user.photoUrl} />
              </div>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              <li>
                <Link to="/profile" className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </Link>
              </li>
                <li>
                  <Link to="/connections">Connections</Link>
                </li>
                <li>
                  <Link to="/requests">Requests</Link>
                </li>
              <li>
                <a onClick={handleLogout}>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;