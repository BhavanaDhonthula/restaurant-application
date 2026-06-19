import './index.css'
import {IoCartOutline} from 'react-icons/io5'

import CartContext from '../context/CartContext'

const Header = props => {
  const {reataurantName} = props
  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value

        const getCartItemsCount = () =>
          cartList?.reduce((acc, eachItem) => acc + eachItem.quantity, 0)

        return (
          <>
            <div className="header-container">
              <h1 className="logo">{reataurantName}</h1>

              <div className="web-cart-container">
                <p>My orders</p>
                <div className="web-cart-count-container">
                  <IoCartOutline size={30} />
                  <div className="count-container">
                    <p className="count">{getCartItemsCount()}</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )
      }}
    </CartContext.Consumer>
  )
}

export default Header
