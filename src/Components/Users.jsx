import React, { useState, useEffect } from "react";
import { Link } from "react-router";


const Users = ({ usersPromise }) => {
  const [users, setUsers] = useState([]);

  // Load initial users from promise
  useEffect(() => {
    if (usersPromise) {
      usersPromise
        .then((data) => setUsers(data))
        .catch((err) => console.log(err));
    }
  }, [usersPromise]);

  // Delete user
  const handleUserDelete = (id) => {
    console.log("delete this user", id);
    fetch(`http://localhost:1000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.deletedCount) {
          const remainingUsers = users.filter((user) => user._id !== id);
          setUsers(remainingUsers);
          console.log("after delete", data);
        }
      })
      .catch((err) => console.log("Error:", err));
  };

  // Add user
  const handleAdduser = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const newUser = { name, email };

    console.log(newUser);

    fetch("http://localhost:1000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("data after creating user in db:", data);

        if (data.insertedId) {
          alert("user added successfully!");
          newUser._id = data.insertedId;
          setUsers([...users, newUser]);
          e.target.reset();
        }
      })
      .catch((err) => console.log("Error:", err));
  };

  return (
    <div>
      <h4>Users: {users.length}</h4>
      <form onSubmit={handleAdduser}>
        <input type="text" name="name" placeholder="name" required />
        <input type="email" name="email" placeholder="email" required />
        <input type="submit" value="Add user" />
      </form>
      <div>
        {users.map((user) => (
          <p key={user._id}>
            {user.name}: {user.email}
            <Link to={`/users/${user._id}`}>Details</Link>
                <Link to={`/update/${user._id}`}>Edit</Link>
            <button onClick={() => handleUserDelete(user._id)}>X</button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
