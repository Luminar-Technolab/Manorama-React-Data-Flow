
import { useState } from 'react'
import './App.css'
import Parent from './components/Parent'
import {userContext} from './context/UserContext'
import Dashboard from './components/Dashboard'
import Profile from './components/Profile'
import UserDetails from './components/UserDetails'
import Card from './components/Card'
import PageLayout from './components/PageLayout'
import MainContent from './components/MainContent'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

function App() {

  const [user,setUser]= useState({
    name:"Max Miller",
    email:"max@gmail.com"
  })
  const userInfo = {
    name:"Kaya Haiden"
  }
console.log("Inside App");

  return (
    <>
    <PageLayout     
    header={<Header/>}
    sidebar={<Sidebar/>}
    footer={<Footer/>}
    >
      <MainContent/>
    </PageLayout>
    <Card>
      <h2>Card Component</h2>
      <h3>Component Composition</h3>
      <button className="btn btn-success">Get Started</button>
    </Card>
    <h1>Data flow : Component Composition </h1>
      <Dashboard>
        <Profile>
          <UserDetails user={userInfo}/>
        </Profile>
      </Dashboard>
      <h1>Data flow : Parent - Child Communication</h1>
      <h1>Data flow : Context Communication</h1>
      <userContext.Provider value={{user,setUser}}>
        <Parent/>
      </userContext.Provider>
      
    </>
  )
}

export default App
