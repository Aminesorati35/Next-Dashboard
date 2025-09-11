"use client";

import { Suspense, useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [users,setUsers] = useState([])
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((data=>data.json()))
    .then(data=>setUsers(data || []))
  },[])

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Counter: {count}</h1>
      <button
        onClick={() => setCount(count + 1)}
        className="mt-2 rounded bg-blue-500 px-4 py-2 text-white"
      >
        Increment
      </button>
        <ul>
         {users.map((user)=>(
            <li key={user.id}>{user.name}</li>
        ))} 
      </ul>
      
    </div>
  );
}
