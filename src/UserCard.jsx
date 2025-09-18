function Usercard() {
    return(
        <div key={user.id} className="user-card">
           <h2>{user.name}</h2>
           <p>Wiek: {user.age}</p>
           <p>Status: {user.status}</p>
          </div>
    )
    
    

}
export default App