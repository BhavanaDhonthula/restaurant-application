import './index.css'
import CartContext from '../context/CartContext'

const DishItem = props => {
  const {dishDetails} = props

  const {
    dishId,
    dishName,
    dishPrice,
    dishImage,
    dishCurrency,
    addonCat,
    dishAvailability,
    dishType,
    dishCalories,
    dishDescription,
  } = dishDetails

  return (
    <CartContext.Consumer>
      {value => {
        const {removeCartItem, addCartItem, cartList} = value

        const getQuantity = () => {
          const cartItem = cartList?.find(
            eachItem => eachItem.dishId === dishId,
          )

          return cartItem ? cartItem.quantity : 0
        }

        const onClickRemoveCartItem = () => {
          if (getQuantity() > 0) {
            removeCartItem(dishDetails)
          }
        }

        const onClickAddCartItem = () => {
          addCartItem(dishDetails)
        }

        return (
          <li className="dish-container">
            <div className="content-container">
              <div className="dish-type-img-container">
                {dishType === 1 ? (
                  <img
                    alt="dish-type-img"
                    src="https://as1.ftcdn.net/v2/jpg/06/09/29/66/1000_F_609296657_KDmMfhFZ2VNuTkMn2uc1q3nd453UZJXk.jpg"
                    className="dish-type-img"
                  />
                ) : (
                  <img
                    className="dish-type-img"
                    alt="dish-type-img"
                    src="https://as1.ftcdn.net/v2/jpg/06/09/29/66/1000_F_609296627_cmZaL9QWAmnkfMzZZxmAqf7pHAUqR1Qx.jpg"
                  />
                )}
              </div>

              <div className="main-content-container">
                <h1 className="dish-name">{dishName}</h1>

                <p className="dish-currency-price">
                  {`${dishCurrency} ${dishPrice}`}
                </p>
                <div className="description-calories-container">
                  <p className="dish-description">{dishDescription}</p>
                  <p className="dish-calories">{`${dishCalories} calories`}</p>
                </div>
                {dishAvailability && (
                  <div className="add-remove-quantity-container">
                    <button
                      type="button"
                      className="quant-modify-btn"
                      onClick={onClickRemoveCartItem}
                      disabled={!dishAvailability}
                    >
                      -
                    </button>

                    <p className="dish-quantity">{getQuantity()}</p>

                    <button
                      type="button"
                      className="quant-modify-btn"
                      onClick={onClickAddCartItem}
                    >
                      +
                    </button>
                  </div>
                )}

                {!dishAvailability && (
                  <p className="availability-status">Not available</p>
                )}

                {addonCat?.length !== 0 && (
                  <p className="customizations-link">
                    Customizations available
                  </p>
                )}
              </div>
            </div>

            <div className="img-container">
              <img src={dishImage} alt={dishName} className="dish-img" />
            </div>
          </li>
        )
      }}
    </CartContext.Consumer>
  )
}

export default DishItem
