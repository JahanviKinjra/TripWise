import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './common/Header.jsx'
import Footer from './common/Footer.jsx'
import Login from './Login.jsx'
import Signin from './Signin.jsx'
import Faq from './Faq.jsx'
import AboutOurApp from './AboutOurApp.jsx'
import Destination from './Destination.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Header/>
    {/* <Login/> */}
    {/* <Signin/> */}
    <AboutOurApp/>
    <Destination/>
    <Faq/>
    <Footer/>

  </StrictMode>,
)
