import './App.css'

import AppRoutes from './router/Routes'
import { ToastContainer } from 'react-toastify';

function App() {
  
  

  return (
    <>
    <AppRoutes />
    <ToastContainer position="top-center" autoClose={3000} />
    </>
      )
}

export default App
