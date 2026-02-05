import React, { useContext, useEffect } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { useState } from 'react'
import { AuthContext } from './context/AuthProvider'
const App = () => {

  // useEffect(() => {
  //   //  setLocalStorage()
  //   getLocalStorage()
  // },)

  const[user,setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const authData = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.setItem('loggedInUser','');
     if(loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      // console.log(userData)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
     }
  },[])
  // console.log(authData.employees)

  const handleLogin = (email, password) => {
   if(email == 'admin@example.com' && password =='123'){
    setUser('admin')
    localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
   
   } else if(authData){
    const employee = authData.employees.find((e)=> email == e.email && e.password == password) 
    if(employee){
         setUser( 'employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}))
    }

   }
   else {
     alert("Inavalid Credentials")
    }
  }
  
  // handleLogin('user@me.com',123)
  
  return (
    <div  >
    {!user ? <Login handleLogin={handleLogin} /> : ''}
    {user == 'admin'? <AdminDashboard changeUser={setUser} /> :(user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null)}
    {/* <EmployeeDashboard /> */}
    {/* <AdminDashboard /> */}
    </div>

  )
  }

export default App
