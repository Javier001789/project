
import './App.css'
const usersData = [
  { id: 1, name: "Pietr Orzel", age: 49, status: "offline" },
  { id: 2, name: "Danidze Popidze", age: 67, status: "online" },
  { id: 3, name: "Tima Artemenko", age: 12, status: "online" },
  { id: 4, name: "Artem Geev", age: 10, status: "offline" },
];

const numery = [];

function App() {

  return (
    <div className='app'>
      <h1>Lista użytkowników</h1>
      <div className="user-list">
        {usersData.map((user) => (
          <div key={user.id} className="user-card">
           <h2>{user.name}</h2>
           <p>Wiek: {user.age}</p>
           <p>Status: {user.status}</p>
          </div>

        ))}
      </div>
    </div>
  )
}

export default App
