import React, { useContext } from 'react'
import { CartProvide } from '../Context/Cartprovide'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
    const {state} = useContext(CartProvide)
    console.log(state)
  return state ? children : <Navigate to="/login"/>
   
}

export default ProtectedRoute
