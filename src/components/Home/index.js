import './index.css'
import {useState, useEffect} from 'react'

import DishItem from '../DishItem'

import Header from '../Header'

const Home = () => {
  const [menuCategories, setMenuCategories] = useState([])
  const [activeTabId, setActiveTabId] = useState('')
  const [categoryDishes, setCategoryDishes] = useState([])
  const [restaurantName, setRestaurantName] = useState('')

  const getRestaurantData = async () => {
    const url =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

    const response = await fetch(url)

    if (response.ok) {
      const data = await response.json()

      console.log('data:', data)

      const restaurantNameFromApi = data[0].restaurant_name
      setRestaurantName(restaurantNameFromApi)

      const menuList = data[0].table_menu_list.map(eachCategory => ({
        menuCategory: eachCategory.menu_category,
        menuCategoryId: eachCategory.menu_category_id,
        categoryDishes: eachCategory.category_dishes.map(eachDish => ({
          dishId: eachDish.dish_id,
          dishName: eachDish.dish_name,
          dishPrice: eachDish.dish_price,
          dishImage: eachDish.dish_image,
          dishCurrency: eachDish.dish_currency,
          dishCalories: eachDish.dish_calories,
          dishDescription: eachDish.dish_description,
          dishAvailability:
            eachDish.dish_availability || eachDish.dish_Availability,
          dishType: eachDish.dish_type || eachDish.dish_Type,
          addonCat: eachDish.addonCat,
        })),
      }))
      console.log(data[0].table_menu_list)
      setMenuCategories(menuList)
      setActiveTabId(menuList[0].menuCategory)
      setCategoryDishes(menuList[0].categoryDishes)
    }
  }

  useEffect(() => {
    getRestaurantData()
  }, [])

  const onClickSetActiveTabId = tabId => {
    const activeCategory = menuCategories?.find(
      eachItem => eachItem.menuCategory === tabId,
    )

    setActiveTabId(tabId)
    setCategoryDishes(activeCategory ? activeCategory.categoryDishes : [])
  }

  console.log(menuCategories)

  return (
    <>
      <Header reataurantName={restaurantName} />
      <div className='scrollable-categories-tabs'>
        {menuCategories?.map(eachCategory => (
          <div
            key={eachCategory.menuCategoryId}
            className='category-tab-container'
          >
            <button
              type='button'
              className={
                activeTabId === eachCategory.menuCategory
                  ? 'active'
                  : 'category-tab'
              }
              onClick={() => {
                onClickSetActiveTabId(eachCategory.menuCategory)
              }}
            >
              {eachCategory.menuCategory}
            </button>
          </div>
        ))}
      </div>
      <ul className='dishes'>
        {categoryDishes?.map(eachDish => (
          <DishItem key={eachDish.dishId} dishDetails={eachDish} />
        ))}
      </ul>
    </>
  )
}

export default Home
