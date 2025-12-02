import React from 'react';

const Users = () => {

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
          e.target.reset();
        }
      })
      .catch((err) => console.log("Error:", err));
  };

  return (
    <div>
      <form onSubmit={handleAdduser}>
        <input type="text" name="name" placeholder="name" />
        <input type="email" name="email" placeholder="email" />
        <input type="submit" value="Add user" />
      </form>
    </div>
  );
};

export default Users;

