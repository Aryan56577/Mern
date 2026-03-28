import { createContext, useState } from "react";

import React from 'react'
export const CartProvide = createContext()

const CartContext = ({children}) => {
  const [state,setState] = useState()
  return (
<CartProvide.Provider value={{state,setState}}>
{children}
</CartProvide.Provider>
  )
}

export default CartContext
