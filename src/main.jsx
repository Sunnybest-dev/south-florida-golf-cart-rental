import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// RentMy global config
window.DOMAIN = 'https://www.southfloridagolfcartrentals.com/'
window.RENTMY_GLOBAL = {
  store_id: 4408,
  locationId: 4690,
  store_name: 'south-florida-golf-carts',
  access_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjo1NzU0LCJkYXRlIjoiMjAyNi0wMy0xMyAwNDoyMjo1NiIsInN0b3JlX2lkIjo0NDA4LCJsb2NhdGlvbiI6NDY5MCwiYXBwX2lkIjo1ODgsImV4cGlyZSI6IjIwMjYtMDMtMTQgMDQ6MjI6MDAiLCJpc19vbmxpbmUiOjAsInNvdXJjZSI6ImFwaSIsImRpc2FibGVfZGVmYXVsdF90aW1lIjpmYWxzZX0.C2nMYz2TsujqfZ-ebxo0jgJYSxBisMroLhnJ97oVMXQ',
  afterOrder: {
    paymentSuccessUrl: 'rentmy-order-complete',
    paymentCancelUrl: 'rentmy-order-complete',
    forIframe_topMode: false,
  },
  emDateTimePicker: {
    detailsPage_endDatePicker_displayIn: 'modal',
    detailsPage_useRangePicker_for_endDate: true,
    detailsPage_endDate_allowRightSideTimePicker: true,
  },
  page: {
    products_list: 'catalog',
    product_details: 'product-details?uid={uuid}',
    package_details: 'package-details?uid={uuid}',
    cart: 'rentmy-cart',
    checkout: 'rentmy-checkout',
    login: '',
    logout: '',
    registration: '',
    reset_password: '',
    customer_profile: '',
    customer_change_password: '',
    customer_change_avatar: '',
    customer_order_history: '',
    order_details: '',
  },
  detailsPage_priceLimitShowFirst: 3,
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
