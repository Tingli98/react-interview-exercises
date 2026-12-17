import { useEffect, useState } from 'react';

export function UserSearch() {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);

  function handleSelect(id) {
    console.log('selected', id);
  }

  useEffect(() => {
    fetch('/api/users?q=' + query)
      .then((res) => res.json())
      .then((data) => {
        users.push(...data);
        setUsers(users);
        setCount(count + 1);
      });
  });

  return (
    <div>
      <input onChange={(e) => setQuery(e.target.value)} />
      <p>Searches: {count}</p>
      {users.map((u, i) => (
        <div key={i} onClick={handleSelect(u.id)}>
          {u.name}
        </div>
      ))}
    </div>
  );
}
