import { useState } from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import UserCard from "./components/UserCard";

function App() {
  const [users, setUsers] = useState([]);
  const [toggle, setToggle] = useState(true);

  return (
    <div className="min-h-screen flex flex-col p-5">
      <Navbar setToggle={setToggle} />

      <main className="flex-1 flex items-center justify-center p-4">
        {toggle ? (
          users.map((user) => <UserCard user={user} setToggle={setToggle} />)
        ) : (
          <Form setToggle={setToggle} setUsers={setUsers} />
        )}
      </main>
    </div>
  );
}

export default App;
