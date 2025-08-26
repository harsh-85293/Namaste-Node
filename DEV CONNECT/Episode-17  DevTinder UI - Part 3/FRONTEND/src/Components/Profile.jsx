import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import EditProfile from "./EditProfile";

const Profile = () => {
  const user = useSelector((store) => store.user);

  if (!user) {
    return (
      <div className="flex justify-center my-10">
        <div className="text-red-500">Please login to view your profile</div>
      </div>
    );
  }

  return (
    <div className="flex justify-center my-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-7xl">
        
        {/* Left Side - Edit Profile Form */}
        <div className="w-full">
          <EditProfile user={user} />
        </div>

        {/* Right Side - Profile Display */}
        <div className="w-full">
          <div className="card bg-base-300 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-6">My Profile</h2>

              {/* Profile Photo and Basic Info */}
              <div className="flex flex-col items-center mb-6">
                <div className="avatar mb-4">
                  <div className="w-48 h-48 rounded-full">
                    <img src={user.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="text-3xl font-bold mb-2">
                    {user.firstName} {user.lastName}
                  </h3>
                  {user.age && user.gender && (
                    <p className="text-gray-600 mb-2 text-lg">
                      {user.age}, {user.gender}
                    </p>
                  )}
                  {user.emailId && (
                    <p className="text-gray-600 mb-2">
                      📧 {user.emailId}
                    </p>
                  )}
                </div>
              </div>

              {/* About Section */}
              {user.about && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-2">About</h4>
                  <p className="text-gray-700 bg-base-200 p-4 rounded-lg">
                    {user.about}
                  </p>
                </div>
              )}

              {/* Skills Section */}
              {user.skills && user.skills.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill, index) => (
                      <div key={index} className="badge badge-primary">
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Profile Stats */}
              <div className="stats shadow bg-base-200 mb-6">
                <div className="stat">
                  <div className="stat-title">Profile Views</div>
                  <div className="stat-value text-primary">0</div>
                  <div className="stat-desc">Since joining</div>
                </div>
                
                <div className="stat">
                  <div className="stat-title">Connections</div>
                  <div className="stat-value text-secondary">0</div>
                  <div className="stat-desc">Professional network</div>
                </div>
                
                <div className="stat">
                  <div className="stat-title">Member Since</div>
                  <div className="stat-value text-accent">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </div>
                  <div className="stat-desc">DevConnect member</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="card-actions justify-center gap-4">
                <Link to="/feed" className="btn btn-primary">
                  Browse Developers
                </Link>
                <Link to="/" className="btn btn-secondary">
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
