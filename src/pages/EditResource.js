import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Edit from "../components/Edit";

const EditResource = ({ resources, updateResource }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const resource = resources.find((res) => res.id === parseInt(id));

  if (!resource) return <p>Resource not found!</p>;

  return (
    <div>
      <h1>Edit Resource</h1>
      <Edit
        resource={resource}
        updateResource={updateResource}
        navigate={navigate}
      />
    </div>
  );
};

export default EditResource;
