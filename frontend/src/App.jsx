import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import './App.css'
import Home from './pages/HomePage'
import DistributorshipOffer from './pages/distributorship';
import ShikshaJyothiCard from './pages/scholorshipdetails';
import AboutUs from './pages/about';
import ProtectedRoute from './pages/ProtectedRoute';
import SProtectedRoute from './pages/studentProtectedRoute';


import LoginPage from './pages/agent/AgentLogin';
import SignUpPage from './pages/agent/AgentSignUp';
import PaymentPage from './pages/agent/Payment';
import WelcomePage from './pages/agent/AgentWelcome';

import TermsAndConditions from './pages/agent/TermsAndConditions';
import STermsAndConditions from './pages/student/termsAndConditions';



import Dashboard from './pages/student/StudentWelcome';
import AadharFormStep1 from './pages/student/ScholorshipForm';
import LoginPage1 from './pages/student/studentLogin';
import SignupPage1 from './pages/student/studentsignup';
import OlympiadPage from './pages/student/olympaid';
import SForgotPassword from './pages/student/studentForgotPassword';
import SupportForm from './pages/student/helpAndSupport';
import DashboardLayout from "./layout/DashboardLayout";



function App() {
  const [count, setCount] = useState(0)

  return (
  <Router>
    <Routes>
      {/* agent page */}
      <Route path='/' element={<Home/>}/>
      <Route path='/agent-login' element={<LoginPage/>}/>
      <Route path='/agent-signup' element={<SignUpPage/>}/>
      <Route path='/payment' element={<PaymentPage/>}/>
      <Route
        path='/AgentWelcome'
        element={
          <ProtectedRoute >
            <WelcomePage  />
          </ProtectedRoute>
        }
      />
      <Route path="/terms" element={<TermsAndConditions />} />
      <Route path="/distributor" element={<DistributorshipOffer />} />
      <Route path="/About-us" element={<AboutUs />} />


        {/* student page */}
      <Route
          element={
            <ProtectedRoute role="student">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/scholorship" element={<AadharFormStep1 />} />
          <Route path="/olympiad" element={<OlympiadPage />} />
          <Route path="/support" element={<SupportForm />} />

        </Route>
        <Route path='/student-login' element={<LoginPage1/>}/>
      <Route path='/student-signup' element={<SignupPage1/>}/>
      <Route path="/student-terms" element={<STermsAndConditions />} />
      <Route path="/scholorshipdetails" element={<ShikshaJyothiCard />} />
      <Route path="/student-forgot-password" element={<SForgotPassword userType="student" />} />
      <Route path="/agent-forgot-password" element={<SForgotPassword userType="agent" />} />


    </Routes>
    </Router>
   
  )
}

export default App
