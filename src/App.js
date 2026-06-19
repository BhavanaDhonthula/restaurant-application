import {useState} from 'react'
import './App.css'
import Home from './components/Home'
import CartContext from './components/context/CartContext'

// write your code here

const App = () => {
  const [cartList, setCartList] = useState([])

  const addCartItem = dish => {
    const isAlreadyExists = cartList?.find(item => item.dishId === dish.dishId)
    if (!isAlreadyExists) {
      const newDish = {...dish, quantity: 1}
      setCartList(prev => [...prev, newDish])
    } else {
      setCartList(prev =>
        prev.map(item =>
          item.dishId === dish.dishId
            ? {...item, quantity: item.quantity + 1}
            : item,
        ),
      )
    }
  }

  const removeCartItem = dish => {
    const isAlreadyExists = cartList?.find(item => item.dishId === dish.dishId)
    if (isAlreadyExists) {
      setCartList(prev =>
        prev
          .map(item =>
            item.dishId === dish.dishId
              ? {...item, quantity: item.quantity - 1}
              : item,
          )
          .filter(item => item.quantity > 0),
      )
    }
  }

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        removeCartItem,
      }}
    >
      <Home />
    </CartContext.Provider>
  )
}

export default App
