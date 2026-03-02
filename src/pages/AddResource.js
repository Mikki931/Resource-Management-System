import React from "react";
import AddForm from "../components/AddForm";
import List from "./List";

const AddResource = ({ resources, addResource }) => {
  return (
    <div>
      <h1>Add Resource Page</h1>
      <AddForm addResource={addResource} />
      {/* <List resources={resources} /> */}
    </div>
  );
};

export default AddResource;
