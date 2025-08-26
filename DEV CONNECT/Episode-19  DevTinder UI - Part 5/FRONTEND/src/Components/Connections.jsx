import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      console.log("API Response:", res.data);
      dispatch(addConnections(res.data.data || []));
    } catch (err) {
      console.log("Error fetching connections:", err.message);
      console.log("Full error:", err);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections || !Array.isArray(connections)) {
    return (
      <div className="text-center my-10">
        <h1 className="text-bold text-3xl">Loading Connections...</h1>
        <p>Please wait while we fetch your connections.</p>
      </div>
    );
  }

  if (connections.length === 0) {
    return (
      <div className="text-center my-10">
        <h1 className="text-bold text-3xl">No Connections Found</h1>
        <p>You haven't made any connections yet.</p>
      </div>
    );
  }

  return (
    <div className="text-center my-10">
      <h1 className="text-bold text-white text-3xl">Connections</h1>
      {connections.map((connection, index) => {
        const { firstName, lastName, photoUrl, gender, age, about, _id } = connection;
        return (
            <div key={_id || index} className="flex justify-center m-4 p-4 border rounded-lg bg-base-200 w-1/2 mx-auto">
                <div>
                    <img src={photoUrl || "https://tse2.mm.bing.net/th/id/OIP.GDzD9q-sQFLKPcjBMUOBOQHaHa?pid=Api&P=0&h=220"} alt="photo" className="w-20 h-20 rounded-full"/>
                </div>
                <div className="flex flex-col text-left mx-4">
                    <h2 className="font-bold text-xl">{firstName + " " + lastName}</h2>
                    {age && gender && <p>{age + ", " + gender}</p>}
                    {about && <p>{about}</p>}
                </div>
            </div>
        )
      })}
    </div>
  );
};

export default Connections;