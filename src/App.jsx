import { useState } from 'react'
// import './assets/css/style.css'
import { BrowserRouter, Routes, Route} from 'react-router-dom';

import StoreCategory from './components/StoreCategory';
import StoreFront from './components/StoreFront';
import StoreProductDetail from './components/StoreProductDetail';
// import Checkout from './components/Checkout';


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StoreCategory />} />
          <Route path="/items" element={<StoreFront />} />
          <Route path="/item/:itemSlug" element={<StoreProductDetail />} />
          {/* <Route path="/checkout" element={<Checkout />} /> */}
          {/* <Route path="/orders" element={<OrderHistory />} /> */}
        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App