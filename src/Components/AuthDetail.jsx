// src/components/AuthDetails.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../slices/authSlice";

const AuthDetails = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  return (
    <div>
      {user ? (
        <>
          <p>Welcome, {user.email}</p>
          <button onClick={() => dispatch(logoutUser())}>Logout</button>
        </>
      ) : (
        <p>No user logged in</p>
      )}
    </div>
  );
};

export default AuthDetails;
