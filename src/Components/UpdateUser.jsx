import React from "react";
import { useLoaderData } from "react-router";

const UpdateUser = () => {
  const user = useLoaderData();

  const handleUpdateUser = (e) => {
    e.preventDefault();
    const name = e.tartget.name.value;
    const email = e.target.email.value;
    const updateUser = {name,email};
    console.log(updateUser);

    // uspdate userinfo in the db

    fetch(
      `http://localhost:1000/users/${user.id}`,
      {
        method:'PUT',
        headers: {
            'content-type': 'application/json'

        },
        body: JSON.stringify(updateUser)
      }
        .then((res) => res.json())
        .then((data) => {
          if (data.modifiedCount){
            console.log('update done',data);
          }
        })
    );
  };
  console.log(user);
  return (
    <div>
      <form>
        <input type="text" name="name" /> <br />
        <input type="email" name="email" /> <br />
        <input type="submit" name="Update User" />
      </form>
    </div>
  );
};

export default UpdateUser;
