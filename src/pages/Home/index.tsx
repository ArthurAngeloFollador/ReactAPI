import "./styles.css";
import Trash from "../../assets/trash.svg";
import api from "../../services/api";
import { useState, useEffect, useRef } from "react";

interface User {
  _id: number;
  name: string;
  email: string;
  age: number;
  password: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);

  const inputName = useRef<HTMLInputElement>(null);
  const inputEmail = useRef<HTMLInputElement>(null);
  const inputPassword = useRef<HTMLInputElement>(null);
  const inputAge = useRef<HTMLInputElement>(null);

  async function getUsers() {
    try {
      const response = await api.get("/clients");
      setUsers(response.data);
    } catch (error) {
      console.error("Error when searching for clients:", error);
    }
  }

  const resetInputs = () => {
    inputName.current!.value = "";
    inputEmail.current!.value = "";
    inputPassword.current!.value = "";
    inputAge.current!.value = "";
  }

  async function createUsers() {
    try {
      await api.post("/clients", {
        name: inputName.current?.value,
        email: inputEmail.current?.value,
        age: Number(inputAge.current?.value),
        password: inputPassword.current?.value,
      });
      getUsers();
    } catch (error) {
      console.error("Error when creating client:", error);
    }
    resetInputs();
  }

  async function deleteUsers(_id: number) {
    try {
      await api.delete(`/clients/${_id}`);
      getUsers();
    } catch (error) {
      console.error("Error when deleting client:", error);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  useEffect(() => {
    console.log(users);
  }, [users]);

  return (
    <div className="container">
      <form>
        <h1>User Sign In</h1>
        <input name="name" type="text" placeholder="Name" ref={inputName} />
        <input name="email" type="email" placeholder="Email" ref={inputEmail} />
        <input
          name="password"
          type="password"
          placeholder="Password"
          ref={inputPassword}
        />
        <input name="age" type="number" placeholder="Age" ref={inputAge} />
        <button type="button" onClick={createUsers}>
          Sign In
        </button>
      </form>
      {users.map((user: User) => (
        <div key={user._id} className="card">
          <div>
            <p>
              Name: <span>{user.name}</span>
            </p>
            <p>
              Email: <span>{user.email}</span>
            </p>
            <p>
              Age: <span>{user.age}</span>
            </p>
          </div>
          <button onClick={() => deleteUsers(user._id)}>
            <img src={Trash} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
