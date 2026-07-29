import React from "react";
import { Route, Routes } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home";
import FindTutors from "../Pages/FindTutors";
import TutorDetails from "../Pages/TutorDetails";
import AddTutorials from "../Pages/AddTutorials";
import MyTutorials from "../Pages/MyTutorials";
import MyBookedTutors from "../Pages/MyBookedTutors";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import NotFound from "../Pages/NotFound";
import PrivateRoute from "../Components/PrivateRoute";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeLayout />}>
        <Route index element={<Home />} />
        <Route path="/find-tutors" element={<FindTutors />} />
        <Route path="/find-tutors/:category" element={<FindTutors />} />
        <Route
          path="/tutor/:id"
          element={
            <PrivateRoute>
              <TutorDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-tutorials"
          element={
            <PrivateRoute>
              <AddTutorials />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-tutorials"
          element={
            <PrivateRoute>
              <MyTutorials />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-booked-tutors"
          element={
            <PrivateRoute>
              <MyBookedTutors />
            </PrivateRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AllRoutes;
