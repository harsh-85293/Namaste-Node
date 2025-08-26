import { BrowserRouter, Routes, Route } from "react-router-dom";
import Body from "./Components/Body"
import Login from "./Components/Login";
import Profile from "./Components/Profile"
import EditProfile from "./Components/EditProfile"
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Feed from "./Components/Feed";
import Connections from "./Components/Connections";
import Requests from "./Components/Requests";
import NavBar from "./Components/NavBar";
import Footer from "./Components/Footer";

function App() {
  return (  
    <Provider store={appStore}>
      <BrowserRouter basename="/">
        <div className="min-h-screen flex flex-col">
          <NavBar />
          <div className="flex-1 pb-20">
            <Routes>
              <Route path="/" element={<Body/>}>
                <Route index element={<Feed/>} />
                <Route path="feed" element={<Feed/>} />
                <Route path="profile" element={<Profile/>} />
                <Route path="edit-profile" element={<EditProfile/>} />
                <Route path="connections" element={<Connections/>} />
                <Route path="requests" element={<Requests/>} />
              </Route>
              <Route path="/login" element={<Login/>} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </Provider>
  );
}

export default App;