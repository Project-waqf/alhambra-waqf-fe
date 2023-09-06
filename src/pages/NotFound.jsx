import React, { useEffect } from "react";
import { useNavigate, useRoutes } from "react-router-dom";

export const NotFound = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/", {});
  });
  return null;
};
