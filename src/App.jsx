import './App.css'
import Users from './Components/Users'

function App() {

  const usersPromise = fetch('http://localhost:1000/users').then(res=> res.json
    ());
    


  return (
    <>
    
      <h1>Simple CRUD operation</h1>
      <Users></Users>
      
    </>
  )
}

export default App
